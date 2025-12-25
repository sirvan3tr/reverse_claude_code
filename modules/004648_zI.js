class zI {
    constructor(A) {
        let Q = A ? lZ.trimArrayEntries([...A]) : [],
            B = Q ? lZ.removeEmptyStringsFromArray(Q) : [];
        if (!B || !B.length) throw zZ(NQA);
        this.scopes = new Set, B.forEach((G) => this.scopes.add(G))
    }
    static fromString(A) {
        let B = (A || c0.EMPTY_STRING).split(" ");
        return new zI(B)
    }
    static createSearchScopes(A) {
        let Q = A && A.length > 0 ? A : [...Qz],
            B = new zI(Q);
        if (!B.containsOnlyOIDCScopes()) B.removeOIDCScopes();
        else B.removeScope(c0.OFFLINE_ACCESS_SCOPE);
        return B
    }
    containsScope(A) {
        let Q = this.printScopesLowerCase().split(" "),
            B = new zI(Q);
        return A ? B.scopes.has(A.toLowerCase()) : !1
    }
    containsScopeSet(A) {
        if (!A || A.scopes.size <= 0) return !1;
        return this.scopes.size >= A.scopes.size && A.asArray().every((Q) => this.containsScope(Q))
    }
    containsOnlyOIDCScopes() {
        let A = 0;
        return _e1.forEach((Q) => {
            if (this.containsScope(Q)) A += 1
        }), this.scopes.size === A
    }
    appendScope(A) {
        if (A) this.scopes.add(A.trim())
    }
    appendScopes(A) {
        try {
            A.forEach((Q) => this.appendScope(Q))
        } catch (Q) {
            throw YQ(DQA)
        }
    }
    removeScope(A) {
        if (!A) throw YQ(HQA);
        this.scopes.delete(A.trim())
    }
    removeOIDCScopes() {
        _e1.forEach((A) => {
            this.scopes.delete(A)
        })
    }
    unionScopeSets(A) {
        if (!A) throw YQ(fn);
        let Q = new Set;
        return A.scopes.forEach((B) => Q.add(B.toLowerCase())), this.scopes.forEach((B) => Q.add(B.toLowerCase())), Q
    }
    intersectingScopeSets(A) {
        if (!A) throw YQ(fn);
        if (!A.containsOnlyOIDCScopes()) A.removeOIDCScopes();
        let Q = this.unionScopeSets(A),
            B = A.getScopeCount(),
            G = this.getScopeCount();
        return Q.size < G + B
    }
    getScopeCount() {
        return this.scopes.size
    }
    asArray() {
        let A = [];
        return this.scopes.forEach((Q) => A.push(Q)), A
    }
    printScopes() {
        if (this.scopes) return this.asArray().join(" ");
        return c0.EMPTY_STRING
    }
    printScopesLowerCase() {
        return this.printScopes().toLowerCase()
    }
}
