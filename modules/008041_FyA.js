var FyA = U(($vZ, FS2) => {
    FS2.exports = Nr;
    var ND0 = NHA(),
        LD0 = G_(),
        {
            JSONParserError: Jk5,
            InvalidPointerError: Xk5,
            MissingPointerError: Ik5,
            isHandledError: Wk5
        } = YS(),
        Kk5 = /\//g,
        Vk5 = /~/g,
        Hk5 = /~1/g,
        Dk5 = /~0/g;

    function Nr(A, Q, B) {
        this.$ref = A, this.path = Q, this.originalPath = B || Q, this.value = void 0, this.circular = !1, this.indirections = 0
    }
    Nr.prototype.resolve = function(A, Q, B) {
        let G = Nr.parse(this.path, this.originalPath);
        this.value = DS2(A);
        for (let Z = 0; Z < G.length; Z++) {
            if (iJ1(this, Q)) this.path = Nr.join(this.path, G.slice(Z));
            if (typeof this.value === "object" && this.value !== null && "$ref" in this.value) return this;
            let Y = G[Z];
            if (this.value[Y] === void 0 || this.value[Y] === null) throw this.value = null, new Ik5(Y, decodeURI(this.originalPath));
            else this.value = this.value[Y]
        }
        if (!this.value || this.value.$ref && LD0.resolve(this.path, this.value.$ref) !== B) iJ1(this, Q);
        return this
    };
    Nr.prototype.set = function(A, Q, B) {
        let G = Nr.parse(this.path),
            Z;
        if (G.length === 0) return this.value = Q, Q;
        this.value = DS2(A);
        for (let Y = 0; Y < G.length - 1; Y++)
            if (iJ1(this, B), Z = G[Y], this.value && this.value[Z] !== void 0) this.value = this.value[Z];
            else this.value = HS2(this, Z, {});
        return iJ1(this, B), Z = G[G.length - 1], HS2(this, Z, Q), A
    };
    Nr.parse = function(A, Q) {
        let B = LD0.getHash(A).substr(1);
        if (!B) return [];
        B = B.split("/");
        for (let G = 0; G < B.length; G++) B[G] = decodeURIComponent(B[G].replace(Hk5, "/").replace(Dk5, "~"));
        if (B[0] !== "") throw new Xk5(B, Q === void 0 ? A : Q);
        return B.slice(1)
    };
    Nr.join = function(A, Q) {
        if (A.indexOf("#") === -1) A += "#";
        Q = Array.isArray(Q) ? Q : [Q];
        for (let B = 0; B < Q.length; B++) {
            let G = Q[B];
            A += "/" + encodeURIComponent(G.replace(Vk5, "~0").replace(Kk5, "~1"))
        }
        return A
    };

    function iJ1(A, Q) {
        if (ND0.isAllowed$Ref(A.value, Q)) {
            let B = LD0.resolve(A.path, A.value.$ref);
            if (B === A.path) A.circular = !0;
            else {
                let G = A.$ref.$refs._resolve(B, A.path, Q);
                if (G === null) return !1;
                if (A.indirections += G.indirections + 1, ND0.isExtended$Ref(A.value)) return A.value = ND0.dereference(A.value, G.value), !1;
                else A.$ref = G.$ref, A.path = G.path, A.value = G.value;
                return !0
            }
        }
    }

    function HS2(A, Q, B) {
        if (A.value && typeof A.value === "object")
            if (Q === "-" && Array.isArray(A.value)) A.value.push(B);
            else A.value[Q] = B;
        else throw new Jk5(`Error assigning $ref pointer "${A.path}". 
Cannot set "${Q}" of a non-object.`);
        return B
    }

    function DS2(A) {
        if (Wk5(A)) throw A;
        return A
    }
});
