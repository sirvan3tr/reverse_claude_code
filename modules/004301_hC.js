var hC = O(() => {
    F4 = class F4 extends Error {
        constructor(A, Q) {
            super(A, Q);
            this.name = nC3
        }
    };
    GMA = class GMA extends Error {
        constructor(A, Q, B) {
            let G = {
                error: "unknown",
                errorDescription: "An unknown error occurred and no additional details are available."
            };
            if (iC3(Q)) G = eSB(Q);
            else if (typeof Q === "string") try {
                let Z = JSON.parse(Q);
                G = eSB(Z)
            } catch (Z) {
                if (A === 400) G = {
                    error: "invalid_request",
                    errorDescription: `The service indicated that the request was invalid.

${Q}`
                };
                else G = {
                    error: "unknown_error",
                    errorDescription: `An unknown error has occurred. Response body:

${Q}`
                }
            } else G = {
                error: "unknown_error",
                errorDescription: "An unknown error occurred and no additional details are available."
            };
            super(`${G.error} Status code: ${A}
More details:
${G.errorDescription},`, B);
            this.statusCode = A, this.errorResponse = G, this.name = Rt1
        }
    };
    _t1 = class _t1 extends Error {
        constructor(A, Q) {
            let B = A.join(`
`);
            super(`${Q}
${B}`);
            this.errors = A, this.name = aC3
        }
    };
    Ju = class Ju extends Error {
        constructor(A) {
            super(A.message, A.cause ? {
                cause: A.cause
            } : void 0);
            this.scopes = A.scopes, this.getTokenOptions = A.getTokenOptions, this.name = "AuthenticationRequiredError"
        }
    }
});

