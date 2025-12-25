var XJ1 = U((V_2, H_2) => {
    (function() {
        var A, Q, B;
        B = NL(), A = MW(), H_2.exports = Q = function() {
            class G extends B {
                constructor(Z, Y, J) {
                    super(Z);
                    if (Y == null) throw Error("Missing DTD notation name. " + this.debugInfo(Y));
                    if (!J.pubID && !J.sysID) throw Error("Public or system identifiers are required for an external entity. " + this.debugInfo(Y));
                    if (this.name = this.stringify.name(Y), this.type = A.NotationDeclaration, J.pubID != null) this.pubID = this.stringify.dtdPubID(J.pubID);
                    if (J.sysID != null) this.sysID = this.stringify.dtdSysID(J.sysID)
                }
                toString(Z) {
                    return this.options.writer.dtdNotation(this, this.options.writer.filterOptions(Z))
                }
            }
            return Object.defineProperty(G.prototype, "publicId", {
                get: function() {
                    return this.pubID
                }
            }), Object.defineProperty(G.prototype, "systemId", {
                get: function() {
                    return this.sysID
                }
            }), G
        }.call(this)
    }).call(V_2)
});
