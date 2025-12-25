var ORA = O(() => {
    RY();
    JR();
    cB1(); /*! @azure/msal-common v15.13.1 2025-10-29 */
    JkB = [aA0, oA0, rA0, on, dB1], yw3 = ["message_only", "additional_action", "basic_action", "user_password_expired", "consent_required", "bad_token"], lB1 = {
        [an]: "No refresh token found in the cache. Please sign-in.",
        [NRA]: "The requested account is not available in the native broker. It may have been deleted or logged out. Please sign-in again using an interactive API.",
        [LRA]: "Refresh token has expired.",
        [on]: "Identity provider returned bad_token due to an expired or invalid refresh token. Please invoke an interactive API to resolve.",
        [dB1]: "`canShowUI` flag in Edge was set to false. User interaction required on web page. Please invoke an interactive API to resolve."
    }, sA0 = {
        noTokensFoundError: {
            code: an,
            desc: lB1[an]
        },
        native_account_unavailable: {
            code: NRA,
            desc: lB1[NRA]
        },
        bad_token: {
            code: on,
            desc: lB1[on]
        }
    };
    cN = class cN extends _6 {
        constructor(A, Q, B, G, Z, Y, J, X) {
            super(A, Q, B);
            Object.setPrototypeOf(this, cN.prototype), this.timestamp = G || c0.EMPTY_STRING, this.traceId = Z || c0.EMPTY_STRING, this.correlationId = Y || c0.EMPTY_STRING, this.claims = J || c0.EMPTY_STRING, this.name = "InteractionRequiredAuthError", this.errorNo = X
        }
    }
});
