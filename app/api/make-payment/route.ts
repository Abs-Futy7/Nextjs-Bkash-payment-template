import { NextResponse, NextRequest } from "next/server";
import connectDb from "@/config/db";
import { v4 as uuidv4 } from "uuid";
import { createPayment } from "@/services/bkash";

// Ensure DB connection is initialized (used for token/payment persistence elsewhere).
connectDb();

// Read bKash credentials from environment. The non-null assertion (`!`) is used here
// to tell TypeScript these will exist at runtime. In production code you should
// validate and fail fast if any required env var is missing.
const bkashConfig = {
    base_url: process.env.BKASH_BASE_URL!,
    username: process.env.BKASH_CHECKOUT_URL_USER_NAME!,
    password: process.env.BKASH_CHECKOUT_URL_PASSWORD!,
    app_key: process.env.BKASH_CHECKOUT_URL_APP_KEY!,
    app_secret: process.env.BKASH_CHECKOUT_URL_APP_SECRET!,
};


// POST handler to create a new payment and return a checkout URL (or error).
// The frontend should call this endpoint when a user wants to pay.
export async function POST(req: NextRequest) {
    try {
        // Parse incoming JSON body from the client (customer details)
        const { email, name, phone } = await req.json();

        // Determine origin to build the callback URL bKash will redirect to.
        // Note: `origin` may be null when called from some clients; validate in production.
        const myUrl = req.headers.get("origin");

        // Generate a short unique order ID for our internal reference
        const paymentId = uuidv4().substring(0, 10);

        // For the example we use a fixed amount. In a real app this would come
        // from the cart/order calculation and should be validated server-side.
        const amount = 1000;

        // Build the payload expected by the bKash create payment flow.
        // `callbackURL` is where bKash will return the user after checkout.
        const paymentDetails = {
            amount: amount,
            callbackURL: `${myUrl}/api/callback`,
            orderID: paymentId,
            reference: "1",
            name: name,
            email: email,
            phone: phone,
        };

        // Call the service wrapper which performs the HTTP request to bKash.
        // `createPayment` returns the provider response, which typically includes
        // a `statusCode` and a `bkashURL` that the client should use to redirect.
        const createPaymentResponse = await createPayment(bkashConfig, paymentDetails);
        console.log(createPaymentResponse);

        // Check provider status. The example checks for "0000" indicating success.
        // If not successful, return a failure JSON response for the frontend to handle.
        if (createPaymentResponse.statusCode !== "0000") {
            return NextResponse.json({ message: "Payment Failed" });
        }

        // On success, return the checkout URL so the frontend can redirect the user.
        return NextResponse.json({ message: "Payment Success", url: createPaymentResponse.bkashURL });
    } catch (error) {
        // Log and return a generic error. Avoid returning detailed error information
        // to clients in production; instead use structured logging/telemetry.
        console.log(error);
        return NextResponse.json({ message: "Something went wrong" });
    }
}