var RL1 = U((d3Q) => {
    Object.defineProperty(d3Q, "__esModule", {
        value: !0
    });
    var sD4 = CQ(),
        tD4 = vO(),
        g3Q = Xh(),
        f3Q, u3Q = "FunctionToString",
        h3Q = new WeakMap,
        eD4 = () => {
            return {
                name: u3Q,
                setupOnce() {
                    f3Q = Function.prototype.toString;
                    try {
                        Function.prototype.toString = function(...A) {
                            let Q = sD4.getOriginalFunction(this),
                                B = h3Q.has(tD4.getClient()) && Q !== void 0 ? Q : this;
                            return f3Q.apply(B, A)
                        }
                    } catch (A) {}
                },
                setup(A) {
                    h3Q.set(A, !0)
                }
            }
        },
        m3Q = g3Q.defineIntegration(eD4),
        AF4 = g3Q.convertIntegrationFnToClass(u3Q, m3Q);
    d3Q.FunctionToString = AF4;
    d3Q.functionToStringIntegration = m3Q
});
