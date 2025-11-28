import { NextResponse, NextRequest } from "next/server";
import { executePayment } from "@/services/bkash";
import connectDB from "@/config/db";

// Establish a DB connection so we can persist or read token/payment records if needed.
// `connectDB()` is idempotent in the example `config/db.ts` and safe to call on module import.
connectDB();


// Collect bKash credentials from environment variables. The trailing `!` tells TypeScript
// that we expect these values to be present at runtime. In production you should validate
// and fail early with a clear error if any required env var is missing.
const bkashConfig = {
    base_url: process.env.BKASH_BASE_URL!,
    username: process.env.BKASH_CHECKOUT_URL_USER_NAME!,
    password: process.env.BKASH_CHECKOUT_URL_PASSWORD!,
    app_key: process.env.BKASH_CHECKOUT_URL_APP_KEY!,
    app_secret: process.env.BKASH_CHECKOUT_URL_APP_SECRET!,
};


// GET handler receives the redirect/callback from bKash after a user completes (or cancels)
// the checkout flow. The bKash flow will usually include a `paymentID` query param which
// identifies the created payment. This handler finalizes (executes) the payment server-side.
export async function GET(req: NextRequest) {
    try {
        // Read query parameters from the incoming request URL
        const query = req.nextUrl.searchParams;
        const paymentId = query.get("paymentID");
        // Base origin (scheme + host + port) to build redirect URLs back to the app
        const myUrl = req.nextUrl.origin;

        // If bKash did not provide a paymentID (possible user cancelled or invalid callback),
        // redirect the user to the cancel page.
        if (!paymentId) return NextResponse.redirect(`${myUrl}/cancel`, 303);

        // Execute the payment with the stored credentials and the received paymentID.
        // `executePayment` is implemented in `services/bkash.ts` and wraps the bKash API call.
        const executePaymentResponse = await executePayment(bkashConfig, paymentId);

        // bKash returns a status code field (in this project the example checks for "0000"
        // which indicates success). If execution failed, redirect to the cancel page.
        if (executePaymentResponse.statusCode !== "0000") {
            return NextResponse.redirect(`${myUrl}/cancel`, 303);
        }

        // On success, redirect the user to the success page.
        return NextResponse.redirect(`${myUrl}/success`, 303);
    } catch (error) {
        // Log the error for debugging, and return a generic JSON error response.
        // In production you might render an error page, capture the error in telemetry,
        // and avoid returning internal error details to clients.
        console.log(error);
        return NextResponse.json({ message: "Something went wrong" });
    }
}
