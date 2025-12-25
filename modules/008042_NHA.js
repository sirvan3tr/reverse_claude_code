var NHA = U((UvZ, CS2) => {
    CS2.exports = R$;
    var zS2 = FyA(),
        {
            InvalidPointerError: Fk5,
            isHandledError: Ek5,
            normalizeError: ES2
        } = YS(),
        {
            safePointerToPath: zk5,
            stripHash: Ck5,
            getHash: $k5
        } = G_();

    function R$() {
        this.path = void 0, this.value = void 0, this.$refs = void 0, this.pathType = void 0, this.errors = void 0
    }
    R$.prototype.addError = function(A) {
        if (this.errors === void 0) this.errors = [];
        let Q = this.errors.map(({
            footprint: B
        }) => B);
        if (Array.isArray(A.errors)) this.errors.push(...A.errors.map(ES2).filter(({
            footprint: B
        }) => !Q.includes(B)));
        else if (!Q.includes(A.footprint)) this.errors.push(ES2(A))
    };
    R$.prototype.exists = function(A, Q) {
        try {
            return this.resolve(A, Q), !0
        } catch (B) {
            return !1
        }
    };
    R$.prototype.get = function(A, Q) {
        return this.resolve(A, Q).value
    };
    R$.prototype.resolve = function(A, Q, B, G) {
        let Z = new zS2(this, A, B);
        try {
            return Z.resolve(this.value, Q, G)
        } catch (Y) {
            if (!Q || !Q.continueOnError || !Ek5(Y)) throw Y;
            if (Y.path === null) Y.path = zk5($k5(G));
            if (Y instanceof Fk5) Y.source = decodeURI(Ck5(G));
            return this.addError(Y), null
        }
    };
    R$.prototype.set = function(A, Q) {
        let B = new zS2(this, A);
        this.value = B.set(this.value, Q)
    };
    R$.is$Ref = function(A) {
        return A && typeof A === "object" && typeof A.$ref === "string" && A.$ref.length > 0
    };
    R$.isExternal$Ref = function(A) {
        return R$.is$Ref(A) && A.$ref[0] !== "#"
    };
    R$.isAllowed$Ref = function(A, Q) {
        if (R$.is$Ref(A)) {
            if (A.$ref.substr(0, 2) === "#/" || A.$ref === "#") return !0;
            else if (A.$ref[0] !== "#" && (!Q || Q.resolve.external)) return !0
        }
    };
    R$.isExtended$Ref = function(A) {
        return R$.is$Ref(A) && Object.keys(A).length > 1
    };
    R$.dereference = function(A, Q) {
        if (Q && typeof Q === "object" && R$.isExtended$Ref(A)) {
            let B = {};
            for (let G of Object.keys(A))
                if (G !== "$ref") B[G] = A[G];
            for (let G of Object.keys(Q))
                if (!(G in B)) B[G] = Q[G];
            return B
        } else return Q
    }
});
