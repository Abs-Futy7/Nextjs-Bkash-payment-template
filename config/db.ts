import mongoose from "mongoose";

// connectDb: establishes a MongoDB connection using Mongoose.
// This helper is deliberately simple but follows a common pattern:
// - Reads `MONGO_URI` from environment variables.
// - Attempts to connect and logs success.
// - Throws a clear error on failure so callers can handle it.
//
// Notes / recommendations:
// - In serverless or hot-reload environments (e.g. Next.js dev), creating
//   multiple connections on each module import can exhaust database connections.
//   For production you may want to cache the connection or check
//   `mongoose.connection.readyState` before calling `connect`.
// - Avoid exposing raw error objects to end users; use structured logs instead.
const connectDb = async () => {
    try {
        // `process.env.MONGO_URI` must be provided. The `!` tells TypeScript
        // that we expect this value to be set; consider adding runtime checks
        // to provide a friendlier error message if it's missing.
        await mongoose.connect(process.env.MONGO_URI!);
        console.log("Database Connected");
    } catch (error) {
        // Log the low-level error for debugging/telemetry. In production
        // consider using a structured logger and include context (e.g. env).
        console.log(error);
        // Throw a new error to avoid leaking implementation details to callers.
        throw new Error("Connection Failed");
    }
}

export default connectDb;