var YkB = O(() => {
    JR(); /*! @azure/msal-common v15.13.1 2025-10-29 */
    mB1 = class mB1 extends _6 {
        constructor(A, Q, B) {
            super(A.errorCode, A.errorMessage, A.subError);
            Object.setPrototypeOf(this, mB1.prototype), this.name = "NetworkError", this.error = A, this.httpStatus = Q, this.responseHeaders = B
        }
    }
});
