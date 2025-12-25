var dR2 = U((uR2, mR2) => {
    (function() {
        var A, Q, B;
        Q = bR2(), B = gR2(), mR2.exports = A = function() {
            class G {
                constructor() {
                    var Z;
                    this.defaultParams = {
                        "canonical-form": !1,
                        "cdata-sections": !1,
                        comments: !1,
                        "datatype-normalization": !1,
                        "element-content-whitespace": !0,
                        entities: !0,
                        "error-handler": new Q,
                        infoset: !0,
                        "validate-if-schema": !1,
                        namespaces: !0,
                        "namespace-declarations": !0,
                        "normalize-characters": !1,
                        "schema-location": "",
                        "schema-type": "",
                        "split-cdata-sections": !0,
                        validate: !1,
                        "well-formed": !0
                    }, this.params = Z = Object.create(this.defaultParams)
                }
                getParameter(Z) {
                    if (this.params.hasOwnProperty(Z)) return this.params[Z];
                    else return null
                }
                canSetParameter(Z, Y) {
                    return !0
                }
                setParameter(Z, Y) {
                    if (Y != null) return this.params[Z] = Y;
                    else return delete this.params[Z]
                }
            }
            return Object.defineProperty(G.prototype, "parameterNames", {
                get: function() {
                    return new B(Object.keys(this.defaultParams))
                }
            }), G
        }.call(this)
    }).call(uR2)
});
