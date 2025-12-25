var NmA = O(() => {
    vZ();
    cq();
    wmA();
    MzA();
    QQQ();
    Hj();
    Lw1();
    Ow1 = {
        transitional: i3A,
        adapter: ["xhr", "http", "fetch"],
        transformRequest: [function(Q, B) {
            let G = B.getContentType() || "",
                Z = G.indexOf("application/json") > -1,
                Y = o1.isObject(Q);
            if (Y && o1.isHTMLForm(Q)) Q = new FormData(Q);
            if (o1.isFormData(Q)) return Z ? JSON.stringify(qmA(Q)) : Q;
            if (o1.isArrayBuffer(Q) || o1.isBuffer(Q) || o1.isStream(Q) || o1.isFile(Q) || o1.isBlob(Q) || o1.isReadableStream(Q)) return Q;
            if (o1.isArrayBufferView(Q)) return Q.buffer;
            if (o1.isURLSearchParams(Q)) return B.setContentType("application/x-www-form-urlencoded;charset=utf-8", !1), Q.toString();
            let X;
            if (Y) {
                if (G.indexOf("application/x-www-form-urlencoded") > -1) return Nw1(Q, this.formSerializer).toString();
                if ((X = o1.isFileList(Q)) || G.indexOf("multipart/form-data") > -1) {
                    let I = this.env && this.env.FormData;
                    return Sc(X ? {
                        "files[]": Q
                    } : Q, I && new I, this.formSerializer)
                }
            }
            if (Y || Z) return B.setContentType("application/json", !1), FQ4(Q);
            return Q
        }],
        transformResponse: [function(Q) {
            let B = this.transitional || Ow1.transitional,
                G = B && B.forcedJSONParsing,
                Z = this.responseType === "json";
            if (o1.isResponse(Q) || o1.isReadableStream(Q)) return Q;
            if (Q && o1.isString(Q) && (G && !this.responseType || Z)) {
                let J = !(B && B.silentJSONParsing) && Z;
                try {
                    return JSON.parse(Q)
                } catch (X) {
                    if (J) {
                        if (X.name === "SyntaxError") throw Y2.from(X, Y2.ERR_BAD_RESPONSE, this, null, this.response);
                        throw X
                    }
                }
            }
            return Q
        }],
        timeout: 0,
        xsrfCookieName: "XSRF-TOKEN",
        xsrfHeaderName: "X-XSRF-TOKEN",
        maxContentLength: -1,
        maxBodyLength: -1,
        env: {
            FormData: x7.classes.FormData,
            Blob: x7.classes.Blob
        },
        validateStatus: function(Q) {
            return Q >= 200 && Q < 300
        },
        headers: {
            common: {
                Accept: "application/json, text/plain, */*",
                "Content-Type": void 0
            }
        }
    };
    o1.forEach(["delete", "get", "head", "post", "put", "patch"], (A) => {
        Ow1.headers[A] = {}
    });
    n3A = Ow1
});
