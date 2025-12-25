var IJ1 = U((D_2, F_2) => {
    (function() {
        var A, Q, B, G, Z, Y, J, X, I;
        ({
            isObject: I
        } = Ib()), X = NL(), A = MW(), Q = ZJ1(), G = YJ1(), B = JJ1(), Z = XJ1(), J = eY1(), F_2.exports = Y = function() {
            class W extends X {
                constructor(K, V, H) {
                    var D, F, E, z;
                    super(K);
                    if (this.type = A.DocType, K.children) {
                        z = K.children;
                        for (F = 0, E = z.length; F < E; F++)
                            if (D = z[F], D.type === A.Element) {
                                this.name = D.name;
                                break
                            }
                    }
                    if (this.documentObject = K, I(V))({
                        pubID: V,
                        sysID: H
                    } = V);
                    if (H == null)[H, V] = [V, H];
                    if (V != null) this.pubID = this.stringify.dtdPubID(V);
                    if (H != null) this.sysID = this.stringify.dtdSysID(H)
                }
                element(K, V) {
                    var H = new B(this, K, V);
                    return this.children.push(H), this
                }
                attList(K, V, H, D, F) {
                    var E = new Q(this, K, V, H, D, F);
                    return this.children.push(E), this
                }
                entity(K, V) {
                    var H = new G(this, !1, K, V);
                    return this.children.push(H), this
                }
                pEntity(K, V) {
                    var H = new G(this, !0, K, V);
                    return this.children.push(H), this
                }
                notation(K, V) {
                    var H = new Z(this, K, V);
                    return this.children.push(H), this
                }
                toString(K) {
                    return this.options.writer.docType(this, this.options.writer.filterOptions(K))
                }
                ele(K, V) {
                    return this.element(K, V)
                }
                att(K, V, H, D, F) {
                    return this.attList(K, V, H, D, F)
                }
                ent(K, V) {
                    return this.entity(K, V)
                }
                pent(K, V) {
                    return this.pEntity(K, V)
                }
                not(K, V) {
                    return this.notation(K, V)
                }
                up() {
                    return this.root() || this.documentObject
                }
                isEqualNode(K) {
                    if (!super.isEqualNode(K)) return !1;
                    if (K.name !== this.name) return !1;
                    if (K.publicId !== this.publicId) return !1;
                    if (K.systemId !== this.systemId) return !1;
                    return !0
                }
            }
            return Object.defineProperty(W.prototype, "entities", {
                get: function() {
                    var K, V, H, D, F;
                    D = {}, F = this.children;
                    for (V = 0, H = F.length; V < H; V++)
                        if (K = F[V], K.type === A.EntityDeclaration && !K.pe) D[K.name] = K;
                    return new J(D)
                }
            }), Object.defineProperty(W.prototype, "notations", {
                get: function() {
                    var K, V, H, D, F;
                    D = {}, F = this.children;
                    for (V = 0, H = F.length; V < H; V++)
                        if (K = F[V], K.type === A.NotationDeclaration) D[K.name] = K;
                    return new J(D)
                }
            }), Object.defineProperty(W.prototype, "publicId", {
                get: function() {
                    return this.pubID
                }
            }), Object.defineProperty(W.prototype, "systemId", {
                get: function() {
                    return this.sysID
                }
            }), Object.defineProperty(W.prototype, "internalSubset", {
                get: function() {
                    throw Error("This DOM method is not implemented." + this.debugInfo())
                }
            }), W
        }.call(this)
    }).call(D_2)
});
