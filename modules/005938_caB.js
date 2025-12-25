var caB = U((paB) => {
    Object.defineProperty(paB, "__esModule", {
        value: !0
    });
    var uaB = $R(),
        q61 = P3(),
        maB = C7(),
        daB = C7(),
        Lm3 = {
            keyword: "patternProperties",
            type: "object",
            schemaType: "object",
            code(A) {
                let {
                    gen: Q,
                    schema: B,
                    data: G,
                    parentSchema: Z,
                    it: Y
                } = A, {
                    opts: J
                } = Y, X = (0, uaB.allSchemaProperties)(B), I = X.filter((E) => (0, maB.alwaysValidSchema)(Y, B[E]));
                if (X.length === 0 || I.length === X.length && (!Y.opts.unevaluated || Y.props === !0)) return;
                let W = J.strictSchema && !J.allowMatchingProperties && Z.properties,
                    K = Q.name("valid");
                if (Y.props !== !0 && !(Y.props instanceof q61.Name)) Y.props = (0, daB.evaluatedPropsToName)(Q, Y.props);
                let {
                    props: V
                } = Y;
                H();

                function H() {
                    for (let E of X) {
                        if (W) D(E);
                        if (Y.allErrors) F(E);
                        else Q.var(K, !0), F(E), Q.if(K)
                    }
                }

                function D(E) {
                    for (let z in W)
                        if (new RegExp(E).test(z))(0, maB.checkStrictMode)(Y, `property ${z} matches pattern ${E} (use allowMatchingProperties)`)
                }

                function F(E) {
                    Q.forIn("key", G, (z) => {
                        Q.if(q61._`${(0,uaB.usePattern)(A,E)}.test(${z})`, () => {
                            let $ = I.includes(E);
                            if (!$) A.subschema({
                                keyword: "patternProperties",
                                schemaProp: E,
                                dataProp: z,
                                dataPropType: daB.Type.Str
                            }, K);
                            if (Y.opts.unevaluated && V !== !0) Q.assign(q61._`${V}[${z}]`, !0);
                            else if (!$ && !Y.allErrors) Q.if((0, q61.not)(K), () => Q.break())
                        })
                    })
                }
            }
        };
    paB.default = Lm3
});
