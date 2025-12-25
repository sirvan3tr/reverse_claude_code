class lQ1 {
    constructor(A) {
        var Q;
        this._policies = [], this._policies = (Q = A === null || A === void 0 ? void 0 : A.slice(0)) !== null && Q !== void 0 ? Q : [], this._orderedPolicies = void 0
    }
    addPolicy(A, Q = {}) {
        if (Q.phase && Q.afterPhase) throw Error("Policies inside a phase cannot specify afterPhase.");
        if (Q.phase && !IxB.has(Q.phase)) throw Error(`Invalid phase name: ${Q.phase}`);
        if (Q.afterPhase && !IxB.has(Q.afterPhase)) throw Error(`Invalid afterPhase name: ${Q.afterPhase}`);
        this._policies.push({
            policy: A,
            options: Q
        }), this._orderedPolicies = void 0
    }
    removePolicy(A) {
        let Q = [];
        return this._policies = this._policies.filter((B) => {
            if (A.name && B.policy.name === A.name || A.phase && B.options.phase === A.phase) return Q.push(B.policy), !1;
            else return !0
        }), this._orderedPolicies = void 0, Q
    }
    sendRequest(A, Q) {
        return this.getOrderedPolicies().reduceRight((Z, Y) => {
            return (J) => {
                return Y.sendRequest(J, Z)
            }
        }, (Z) => A.sendRequest(Z))(Q)
    }
    getOrderedPolicies() {
        if (!this._orderedPolicies) this._orderedPolicies = this.orderPolicies();
        return this._orderedPolicies
    }
    clone() {
        return new lQ1(this._policies)
    }
    static create() {
        return new lQ1
    }
    orderPolicies() {
        let A = [],
            Q = new Map;

        function B(D) {
            return {
                name: D,
                policies: new Set,
                hasRun: !1,
                hasAfterPolicies: !1
            }
        }
        let G = B("Serialize"),
            Z = B("None"),
            Y = B("Deserialize"),
            J = B("Retry"),
            X = B("Sign"),
            I = [G, Z, Y, J, X];

        function W(D) {
            if (D === "Retry") return J;
            else if (D === "Serialize") return G;
            else if (D === "Deserialize") return Y;
            else if (D === "Sign") return X;
            else return Z
        }
        for (let D of this._policies) {
            let {
                policy: F,
                options: E
            } = D, z = F.name;
            if (Q.has(z)) throw Error("Duplicate policy names not allowed in pipeline");
            let $ = {
                policy: F,
                dependsOn: new Set,
                dependants: new Set
            };
            if (E.afterPhase) $.afterPhase = W(E.afterPhase), $.afterPhase.hasAfterPolicies = !0;
            Q.set(z, $), W(E.phase).policies.add($)
        }
        for (let D of this._policies) {
            let {
                policy: F,
                options: E
            } = D, z = F.name, $ = Q.get(z);
            if (!$) throw Error(`Missing node for policy ${z}`);
            if (E.afterPolicies)
                for (let L of E.afterPolicies) {
                    let N = Q.get(L);
                    if (N) $.dependsOn.add(N), N.dependants.add($)
                }
            if (E.beforePolicies)
                for (let L of E.beforePolicies) {
                    let N = Q.get(L);
                    if (N) N.dependsOn.add($), $.dependants.add(N)
                }
        }

        function K(D) {
            D.hasRun = !0;
            for (let F of D.policies) {
                if (F.afterPhase && (!F.afterPhase.hasRun || F.afterPhase.policies.size)) continue;
                if (F.dependsOn.size === 0) {
                    A.push(F.policy);
                    for (let E of F.dependants) E.dependsOn.delete(F);
                    Q.delete(F.policy.name), D.policies.delete(F)
                }
            }
        }

        function V() {
            for (let D of I) {
                if (K(D), D.policies.size > 0 && D !== Z) {
                    if (!Z.hasRun) K(Z);
                    return
                }
                if (D.hasAfterPolicies) K(Z)
            }
        }
        let H = 0;
        while (Q.size > 0) {
            H++;
            let D = A.length;
            if (V(), A.length <= D && H > 1) throw Error("Cannot satisfy policy dependencies due to requirements cycle.")
        }
        return A
    }
}

