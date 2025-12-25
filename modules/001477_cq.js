var cq = O(() => {
    vZ();
    o1.inherits(m3A, Error, {
        toJSON: function() {
            return {
                message: this.message,
                name: this.name,
                description: this.description,
                number: this.number,
                fileName: this.fileName,
                lineNumber: this.lineNumber,
                columnNumber: this.columnNumber,
                stack: this.stack,
                config: o1.toJSONObject(this.config),
                code: this.code,
                status: this.status
            }
        }
    });
    xAQ = m3A.prototype, yAQ = {};
    ["ERR_BAD_OPTION_VALUE", "ERR_BAD_OPTION", "ECONNABORTED", "ETIMEDOUT", "ERR_NETWORK", "ERR_FR_TOO_MANY_REDIRECTS", "ERR_DEPRECATED", "ERR_BAD_RESPONSE", "ERR_BAD_REQUEST", "ERR_CANCELED", "ERR_NOT_SUPPORT", "ERR_INVALID_URL"].forEach((A) => {
        yAQ[A] = {
            value: A
        }
    });
    Object.defineProperties(m3A, yAQ);
    Object.defineProperty(xAQ, "isAxiosError", {
        value: !0
    });
    m3A.from = (A, Q, B, G, Z, Y) => {
        let J = Object.create(xAQ);
        return o1.toFlatObject(A, J, function(I) {
            return I !== Error.prototype
        }, (X) => {
            return X !== "isAxiosError"
        }), m3A.call(J, A.message, Q, B, G, Z), J.cause = A, J.name = A.name, Y && Object.assign(J, Y), J
    };
    Y2 = m3A
});
