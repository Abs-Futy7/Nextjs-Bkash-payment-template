"use server"

import axios from "axios"
import { v4 as uuidv4 } from "uuid";
import Bkash from "@/model/bkashToken";


/**
 * Bkash service wrapper
 *
 * This file contains small helper functions that integrate with bKash's
 * tokenized checkout APIs. It handles:
 * - Creating a payment (returns provider response including a checkout URL)
 * - Executing a payment after the user completes checkout
 * - Obtaining and caching an auth token required for provider requests
 *
 * Notes:
 * - Responses are returned as-is from the provider (no heavy transformation).
 * - Token caching is implemented using a simple Mongo model (`model/bkashToken`).
 * - Error handling is basic for brevity; consider richer error types and logging.
 */

interface BkashConfig {
    base_url: string | undefined,
    username: string | undefined,
    password: string | undefined,
    app_key: string | undefined,
    app_secret: string | undefined
}

interface PaymentDetails {
    amount: number,       // amount in BDT (or provider currency units)
    callbackURL: string,  // URL bKash will redirect to after checkout
    orderID: string,      // merchant's order ID
    reference: string,
    name: string,
    email: string,
    phone: string,
}


/**
 * createPayment
 * - Validates minimal required fields (amount, callbackURL).
 * - Calls bKash `/tokenized/checkout/create` endpoint to create a checkout session.
 * - Requires valid auth headers (provided by `authHeaders` -> `grantToken`).
 * - Returns the provider response object. On validation failure, returns a
 *   small object with a `statusCode` and `statusMessage` so callers can handle it.
 */
export async function createPayment(bkashConfig: BkashConfig, paymentDetails: PaymentDetails) {
    try {
        const { amount, callbackURL, orderID, reference } = paymentDetails
        // Basic validations with a short status object on failure
        if (!amount) {
            return {
                statusCode: 2065,
                statusMessage: 'amount required'
            }
        } else {
            if (amount < 1) {
                return {
                    statusCode: 2065,
                    statusMessage: 'minimum amount 1'
                }
            }
        }

        if (!callbackURL) {
            return {
                statusCode: 2065,
                statusMessage: 'callbackURL required'
            }
        }

        // Build and POST the create payment request. The provider expects fields
        // like mode, currency, intent, amount, callbackURL and merchant invoice.
        const response = await axios.post(
            `${bkashConfig?.base_url}/tokenized/checkout/create`,
            {
                mode: "0011",
                currency: "BDT",
                intent: "sale",
                amount,
                callbackURL,
                payerReference: reference || "1",
                merchantInvoiceNumber: orderID || "Inv_" + uuidv4().substring(0, 6)
            },
            {
                headers: await authHeaders(bkashConfig),
            }
        )

        // Return provider response data directly. Typical fields include statusCode
        // and a URL to redirect the user to for payment (e.g., `bkashURL`).
        return response?.data
    } catch (e) {
        console.error("Create Bkash Payment Error:", e);
        return e
    }
}


/**
 * executePayment
 * - Called when bKash redirects back to the callback URL with a `paymentID`.
 * - Calls bKash `/tokenized/checkout/execute` to finalize the transaction.
 * - Returns the provider response (or `null` on error).
 */
export async function executePayment(bkashConfig: BkashConfig, paymentID: string) {
    try {
        const response = await axios.post(`${bkashConfig?.base_url}/tokenized/checkout/execute`,
            {
                paymentID,
            },
            {
                headers: await authHeaders(bkashConfig),
            }
        )

        return response?.data
    } catch (error) {
        console.log("Error from bkash exectePayment: ", error)
        return null
    }
}


/**
 * authHeaders
 * - Returns headers required by bKash endpoints including a bearer/auth token
 *   (obtained via `grantToken`) and the app key.
 */
const authHeaders = async (bkashConfig: BkashConfig) => {
    return {
        "Content-Type": "application/json",
        Accept: "application/json",
        authorization: await grantToken(bkashConfig),
        "x-app-key": bkashConfig?.app_key,
    }
}


/**
 * grantToken
 * - Returns a valid auth token. This implementation attempts to read a cached
 *   token from the `Bkash` Mongoose model (single document).
 * - If no token exists or it's older than 1 hour, `setToken` is called to
 *   request a fresh token and persist it.
 * - This is a simple cache; it assumes a single-token document and a single
 *   process writing to it. For distributed systems consider a robust cache
 *   (Redis) or database locking.
 */
const grantToken = async (bkashConfig: BkashConfig) => {
    try {
        const findToken = await Bkash.findOne({})

        // If no token found or token is older than 1 hour, request a new one
        if (!findToken || findToken.updatedAt < new Date(Date.now() - 3600000)) { // 1 hour
            return await setToken(bkashConfig)
        }

        return findToken.auth_token
    } catch (e) {
        console.log(e)
        return null
    }
}


/**
 * setToken
 * - Calls the provider token grant endpoint and persists the returned `id_token`
 *   to the `Bkash` collection (create or update a single document).
 * - Returns the `id_token` (or undefined) after persistence.
 */
const setToken = async (bkashConfig: BkashConfig) => {
    const response = await axios.post(
        `${bkashConfig?.base_url}/tokenized/checkout/token/grant`,
        tokenParameters(bkashConfig),
        {
            headers: tokenHeaders(bkashConfig),
        }
    )
    if (response?.data?.id_token) {
        const findToken = await Bkash.findOne({})
        if (findToken) {
            findToken.auth_token = response?.data?.id_token
            await findToken.save()
        } else {
            await Bkash.create(
                {
                    auth_token: response?.data?.id_token
                }
            )
        }
    }
    return response?.data?.id_token
}


/**
 * tokenParameters
 * - Parameters sent to the token grant endpoint. Typically `app_key` and
 *   `app_secret` are required. Keep these credentials secret.
 */
const tokenParameters = (bkashConfig: BkashConfig) => {
    return {
        app_key: bkashConfig?.app_key,
        app_secret: bkashConfig?.app_secret,
    }
}


/**
 * tokenHeaders
 * - Headers for the token grant request. These include the merchant username
 *   and password as required by the bKash token endpoint.
 */
const tokenHeaders = (bkashConfig: BkashConfig) => {
    return {
        "Content-Type": "application/json",
        Accept: "application/json",
        username: bkashConfig?.username,
        password: bkashConfig?.password,
    }
}