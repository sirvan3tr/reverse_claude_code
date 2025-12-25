var DSB = U((VSB) => {
    Object.defineProperty(VSB, "__esModule", {
        value: !0
    });
    VSB.IAMAuth = void 0;
    class KSB {
        constructor(A, Q) {
            this.selector = A, this.token = Q, this.selector = A, this.token = Q
        }
        getRequestHeaders() {
            return {
                "x-goog-iam-authority-selector": this.selector,
                "x-goog-iam-authorization-token": this.token
            }
        }
    }
    VSB.IAMAuth = KSB
});
