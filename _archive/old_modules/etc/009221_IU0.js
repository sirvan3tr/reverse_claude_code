var IU0 = U((Vn2) => {
    Object.defineProperty(Vn2, "__esModule", {
        value: !0
    });
    Vn2.CoreLogger = void 0;
    var JK1 = XZ(),
        mt5 = function() {
            function A() {
                this._logs = []
            }
            return A.prototype.log = function(Q, B, G) {
                var Z = new Date;
                this._logs.push({
                    level: Q,
                    message: B,
                    time: Z,
                    extras: G
                })
            }, Object.defineProperty(A.prototype, "logs", {
                get: function() {
                    return this._logs
                },
                enumerable: !1,
                configurable: !0
            }), A.prototype.flush = function() {
                if (this.logs.length > 1) {
                    var Q = this._logs.reduce(function(B, G) {
                        var Z, Y, J, X = JK1.__assign(JK1.__assign({}, G), {
                            json: JSON.stringify(G.extras, null, " "),
                            extras: G.extras
                        });
                        delete X.time;
                        var I = (J = (Y = G.time) === null || Y === void 0 ? void 0 : Y.toISOString()) !== null && J !== void 0 ? J : "";
                        if (B[I]) I = "".concat(I, "-").concat(Math.random());
                        return JK1.__assign(JK1.__assign({}, B), (Z = {}, Z[I] = X, Z))
                    }, {});
                    if (console.table) console.table(Q);
                    else console.log(Q)
                } else this.logs.forEach(function(B) {
                    var {
                        level: G,
                        message: Z,
                        extras: Y
                    } = B;
                    if (G === "info" || G === "debug") console.log(Z, Y !== null && Y !== void 0 ? Y : "");
                    else console[G](Z, Y !== null && Y !== void 0 ? Y : "")
                });
                this._logs = []
            }, A
        }();
    Vn2.CoreLogger = mt5
});
