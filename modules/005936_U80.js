var U80 = U((kaB) => {
    Object.defineProperty(kaB, "__esModule", {
        value: !0
    });
    var U61 = $R(),
        eT = P3(),
        zm3 = au(),
        w61 = C7(),
        Cm3 = {
            message: "must NOT have additional properties",
            params: ({
                params: A
            }) => eT._`{additionalProperty: ${A.additionalProperty}}`
        },
        $m3 = {
            keyword: "additionalProperties",
            type: ["object"],
            schemaType: ["boolean", "object"],
            allowUndefined: !0,
            trackErrors: !0,
            error: Cm3,
            code(A) {
                let {
                    gen: Q,
                    schema: B,
                    parentSchema: G,
                    data: Z,
                    errsCount: Y,
                    it: J
                } = A;
                if (!Y) throw Error("ajv implementation error");
                let {
                    allErrors: X,
                    opts: I
                } = J;
                if (J.props = !0, I.removeAdditional !== "all" && (0, w61.alwaysValidSchema)(J, B)) return;
                let W = (0, U61.allSchemaProperties)(G.properties),
                    K = (0, U61.allSchemaProperties)(G.patternProperties);
                V(), A.ok(eT._`${Y} === ${zm3.default.errors}`);

                function V() {
                    Q.forIn("key", Z, (z) => {
                        if (!W.length && !K.length) F(z);
                        else Q.if(H(z), () => F(z))
                    })
                }

                function H(z) {
                    let $;
                    if (W.length > 8) {
                        let L = (0, w61.schemaRefOrVal)(J, G.properties, "properties");
                        $ = (0, U61.isOwnProperty)(Q, L, z)
                    } else if (W.length) $ = (0, eT.or)(...W.map((L) => eT._`${z} === ${L}`));
                    else $ = eT.nil;
                    if (K.length) $ = (0, eT.or)($, ...K.map((L) => eT._`${(0,U61.usePattern)(A,L)}.test(${z})`));
                    return (0, eT.not)($)
                }

                function D(z) {
                    Q.code(eT._`delete ${Z}[${z}]`)
                }

                function F(z) {
                    if (I.removeAdditional === "all" || I.removeAdditional && B === !1) {
                        D(z);
                        return
                    }
                    if (B === !1) {
                        if (A.setParams({
                                additionalProperty: z
                            }), A.error(), !X) Q.break();
                        return
                    }
                    if (typeof B == "object" && !(0, w61.alwaysValidSchema)(J, B)) {
                        let $ = Q.name("valid");
                        if (I.removeAdditional === "failing") E(z, $, !1), Q.if((0, eT.not)($), () => {
                            A.reset(), D(z)
                        });
                        else if (E(z, $), !X) Q.if((0, eT.not)($), () => Q.break())
                    }
                }

                function E(z, $, L) {
                    let N = {
                        keyword: "additionalProperties",
                        dataProp: z,
                        dataPropType: w61.Type.Str
                    };
                    if (L === !1) Object.assign(N, {
                        compositeRule: !0,
                        createErrors: !1,
                        allErrors: !1
                    });
                    A.subschema(N, $)
                }
            }
        };
    kaB.default = $m3
});
