var qS2 = U((wvZ, wS2) => {
    var {
        ono: $S2
    } = Ur(), Uk5 = NHA(), Lr = G_();
    wS2.exports = JS;

    function JS() {
        this.circular = !1, this._$refs = {}, this._root$Ref = null
    }
    JS.prototype.paths = function(A) {
        return US2(this._$refs, arguments).map((B) => {
            return B.decoded
        })
    };
    JS.prototype.values = function(A) {
        let Q = this._$refs;
        return US2(Q, arguments).reduce((G, Z) => {
            return G[Z.decoded] = Q[Z.encoded].value, G
        }, {})
    };
    JS.prototype.toJSON = JS.prototype.values;
    JS.prototype.exists = function(A, Q) {
        try {
            return this._resolve(A, "", Q), !0
        } catch (B) {
            return !1
        }
    };
    JS.prototype.get = function(A, Q) {
        return this._resolve(A, "", Q).value
    };
    JS.prototype.set = function(A, Q) {
        let B = Lr.resolve(this._root$Ref.path, A),
            G = Lr.stripHash(B),
            Z = this._$refs[G];
        if (!Z) throw $S2(`Error resolving $ref pointer "${A}". 
"${G}" not found.`);
        Z.set(B, Q)
    };
    JS.prototype._add = function(A) {
        let Q = Lr.stripHash(A),
            B = new Uk5;
        return B.path = Q, B.$refs = this, this._$refs[Q] = B, this._root$Ref = this._root$Ref || B, B
    };
    JS.prototype._resolve = function(A, Q, B) {
        let G = Lr.resolve(this._root$Ref.path, A),
            Z = Lr.stripHash(G),
            Y = this._$refs[Z];
        if (!Y) throw $S2(`Error resolving $ref pointer "${A}". 
"${Z}" not found.`);
        return Y.resolve(G, B, A, Q)
    };
    JS.prototype._get$Ref = function(A) {
        A = Lr.resolve(this._root$Ref.path, A);
        let Q = Lr.stripHash(A);
        return this._$refs[Q]
    };

    function US2(A, Q) {
        let B = Object.keys(A);
        if (Q = Array.isArray(Q[0]) ? Q[0] : Array.prototype.slice.call(Q), Q.length > 0 && Q[0]) B = B.filter((G) => {
            return Q.indexOf(A[G].pathType) !== -1
        });
        return B.map((G) => {
            return {
                encoded: G,
                decoded: A[G].pathType === "file" ? Lr.toFileSystemPath(G, !0) : G
            }
        })
    }
});
