var IN1 = U((w9Q) => {
    Object.defineProperty(w9Q, "__esModule", {
        value: !0
    });
    var HdA = SO(),
        VdA = xO(),
        w84 = LE(),
        DdA = Bh(),
        q84 = w84.GLOBAL_OBJ,
        BCA = "__sentry_xhr_v3__";

    function N84(A) {
        DdA.addHandler("xhr", A), DdA.maybeInstrument("xhr", U9Q)
    }

    function U9Q() {
        if (!q84.XMLHttpRequest) return;
        let A = XMLHttpRequest.prototype;
        VdA.fill(A, "open", function(Q) {
            return function(...B) {
                let G = Date.now(),
                    Z = HdA.isString(B[0]) ? B[0].toUpperCase() : void 0,
                    Y = L84(B[1]);
                if (!Z || !Y) return Q.apply(this, B);
                if (this[BCA] = {
                        method: Z,
                        url: Y,
                        request_headers: {}
                    }, Z === "POST" && Y.match(/sentry_key/)) this.__sentry_own_request__ = !0;
                let J = () => {
                    let X = this[BCA];
                    if (!X) return;
                    if (this.readyState === 4) {
                        try {
                            X.status_code = this.status
                        } catch (W) {}
                        let I = {
                            args: [Z, Y],
                            endTimestamp: Date.now(),
                            startTimestamp: G,
                            xhr: this
                        };
                        DdA.triggerHandlers("xhr", I)
                    }
                };
                if ("onreadystatechange" in this && typeof this.onreadystatechange === "function") VdA.fill(this, "onreadystatechange", function(X) {
                    return function(...I) {
                        return J(), X.apply(this, I)
                    }
                });
                else this.addEventListener("readystatechange", J);
                return VdA.fill(this, "setRequestHeader", function(X) {
                    return function(...I) {
                        let [W, K] = I, V = this[BCA];
                        if (V && HdA.isString(W) && HdA.isString(K)) V.request_headers[W.toLowerCase()] = K;
                        return X.apply(this, I)
                    }
                }), Q.apply(this, B)
            }
        }), VdA.fill(A, "send", function(Q) {
            return function(...B) {
                let G = this[BCA];
                if (!G) return Q.apply(this, B);
                if (B[0] !== void 0) G.body = B[0];
                let Z = {
                    args: [G.method, G.url],
                    startTimestamp: Date.now(),
                    xhr: this
                };
                return DdA.triggerHandlers("xhr", Z), Q.apply(this, B)
            }
        })
    }

    function L84(A) {
        if (HdA.isString(A)) return A;
        try {
            return A.toString()
        } catch (Q) {}
        return
    }
    w9Q.SENTRY_XHR_DATA_KEY = BCA;
    w9Q.addXhrInstrumentationHandler = N84;
    w9Q.instrumentXHR = U9Q
});
