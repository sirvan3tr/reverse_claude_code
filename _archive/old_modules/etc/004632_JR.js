var JR = O(() => {
    RY();
    je1(); /*! @azure/msal-common v15.13.1 2025-10-29 */
    DB1 = {
        [MMA]: "Unexpected error in authentication.",
        [RMA]: "Post request failed from the network, could be a 4xx/5xx or a network unavailability. Please check the exact error code for details."
    }, Te1 = {
        unexpectedError: {
            code: MMA,
            desc: DB1[MMA]
        },
        postRequestFailed: {
            code: RMA,
            desc: DB1[RMA]
        }
    };
    _6 = class _6 extends Error {
        constructor(A, Q, B) {
            let G = Q ? `${A}: ${Q}` : A;
            super(G);
            Object.setPrototypeOf(this, _6.prototype), this.errorCode = A || c0.EMPTY_STRING, this.errorMessage = Q || c0.EMPTY_STRING, this.subError = B || c0.EMPTY_STRING, this.name = "AuthError"
        }
        setCorrelationId(A) {
            this.correlationId = A
        }
    }
});
