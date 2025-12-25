var FeB = U((DeB) => {
    Object.defineProperty(DeB, "__esModule", {
        value: !0
    });
    var B81 = m8(),
        HeB = $7(),
        Wo3 = {
            message: ({
                params: A
            }) => B81.str`must match "${A.ifClause}" schema`,
            params: ({
                params: A
            }) => B81._`{failingKeyword: ${A.ifClause}}`
        },
        Ko3 = {
            keyword: "if",
            schemaType: ["object", "boolean"],
            trackErrors: !0,
            error: Wo3,
            code(A) {
                let {
                    gen: Q,
                    parentSchema: B,
                    it: G
                } = A;
                if (B.then === void 0 && B.else === void 0)(0, HeB.checkStrictMode)(G, '"if" without "then" and "else" is ignored');
                let Z = VeB(G, "then"),
                    Y = VeB(G, "else");
                if (!Z && !Y) return;
                let J = Q.let("valid", !0),
                    X = Q.name("_valid");
                if (I(), A.reset(), Z && Y) {
                    let K = Q.let("ifClause");
                    A.setParams({
                        ifClause: K
                    }), Q.if(X, W("then", K), W("else", K))
                } else if (Z) Q.if(X, W("then"));
                else Q.if((0, B81.not)(X), W("else"));
                A.pass(J, () => A.error(!0));

                function I() {
                    let K = A.subschema({
                        keyword: "if",
                        compositeRule: !0,
                        createErrors: !1,
                        allErrors: !1
                    }, X);
                    A.mergeEvaluated(K)
                }

                function W(K, V) {
                    return () => {
                        let H = A.subschema({
                            keyword: K
                        }, X);
                        if (Q.assign(J, X), A.mergeValidEvaluated(H, J), V) Q.assign(V, B81._`${K}`);
                        else A.setParams({
                            ifClause: K
                        })
                    }
                }
            }
        };

    function VeB(A, Q) {
        let B = A.schema[Q];
        return B !== void 0 && !(0, HeB.alwaysValidSchema)(A, B)
    }
    DeB.default = Ko3
});
