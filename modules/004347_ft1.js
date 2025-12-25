var ft1 = O(() => {
    vt1();
    VxB();
    XMA();
    Z$3 = new hv;
    Gw = class Gw extends Error {
        constructor(A, Q = {}) {
            super(A);
            this.name = "RestError", this.code = Q.code, this.statusCode = Q.statusCode, Object.defineProperty(this, "request", {
                value: Q.request,
                enumerable: !1
            }), Object.defineProperty(this, "response", {
                value: Q.response,
                enumerable: !1
            }), Object.defineProperty(this, KxB, {
                value: () => {
                    return `RestError: ${this.message} 
 ${Z$3.sanitize(Object.assign(Object.assign({},this),{request:this.request,response:this.response}))}`
                },
                enumerable: !1
            }), Object.setPrototypeOf(this, Gw.prototype)
        }
    };
    Gw.REQUEST_SEND_ERROR = "REQUEST_SEND_ERROR";
    Gw.PARSE_ERROR = "PARSE_ERROR"
});

