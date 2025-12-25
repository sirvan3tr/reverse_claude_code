var lvB = O(() => {
    JR();
    pvB(); /*! @azure/msal-common v15.13.1 2025-10-29 */
    pe1 = {
        [de1]: "Exceeded cache storage capacity.",
        [LB1]: "Unexpected error occurred when using cache storage."
    };
    GRA = class GRA extends _6 {
        constructor(A, Q) {
            let B = Q || (pe1[A] ? pe1[A] : pe1[LB1]);
            super(`${A}: ${B}`);
            Object.setPrototypeOf(this, GRA.prototype), this.name = "CacheError", this.errorCode = A, this.errorMessage = B
        }
    }
});
