var raB = U((oaB) => {
    Object.defineProperty(oaB, "__esModule", {
        value: !0
    });
    var N61 = P3(),
        Sm3 = C7(),
        xm3 = {
            message: "must match exactly one schema in oneOf",
            params: ({
                params: A
            }) => N61._`{passingSchemas: ${A.passing}}`
        },
        ym3 = {
            keyword: "oneOf",
            schemaType: "array",
            trackErrors: !0,
            error: xm3,
            code(A) {
                let {
                    gen: Q,
                    schema: B,
                    parentSchema: G,
                    it: Z
                } = A;
                if (!Array.isArray(B)) throw Error("ajv implementation error");
                if (Z.opts.discriminator && G.discriminator) return;
                let Y = B,
                    J = Q.let("valid", !1),
                    X = Q.let("passing", null),
                    I = Q.name("_valid");
                A.setParams({
                    passing: X
                }), Q.block(W), A.result(J, () => A.reset(), () => A.error(!0));

                function W() {
                    Y.forEach((K, V) => {
                        let H;
                        if ((0, Sm3.alwaysValidSchema)(Z, K)) Q.var(I, !0);
                        else H = A.subschema({
                            keyword: "oneOf",
                            schemaProp: V,
                            compositeRule: !0
                        }, I);
                        if (V > 0) Q.if(N61._`${I} && ${J}`).assign(J, !1).assign(X, N61._`[${X}, ${V}]`).else();
                        Q.if(I, () => {
                            if (Q.assign(J, !0), Q.assign(X, V), H) A.mergeEvaluated(H, N61.Name)
                        })
                    })
                }
            }
        };
    oaB.default = ym3
});
