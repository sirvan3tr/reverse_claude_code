var H30 = U((ntB) => {
    Object.defineProperty(ntB, "__esModule", {
        value: !0
    });
    var t61 = wR(),
        ZP = m8(),
        ma3 = eu(),
        e61 = $7(),
        da3 = {
            message: "must NOT have additional properties",
            params: ({
                params: A
            }) => ZP._`{additionalProperty: ${A.additionalProperty}}`
        },
        pa3 = {
            keyword: "additionalProperties",
            type: ["object"],
            schemaType: ["boolean", "object"],
            allowUndefined: !0,
            trackErrors: !0,
            error: da3,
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
                if (J.props = !0, I.removeAdditional !== "all" && (0, e61.alwaysValidSchema)(J, B)) return;
                let W = (0, t61.allSchemaProperties)(G.properties),
                    K = (0, t61.allSchemaProperties)(G.patternProperties);
                V(), A.ok(ZP._`${Y} === ${ma3.default.errors}`);

                function V() {
                    Q.forIn("key", Z, (z) => {
                        if (!W.length && !K.length) F(z);
                        else Q.if(H(z), () => F(z))
                    })
                }

                function H(z) {
                    let $;
                    if (W.length > 8) {
                        let L = (0, e61.schemaRefOrVal)(J, G.properties, "properties");
                        $ = (0, t61.isOwnProperty)(Q, L, z)
                    } else if (W.length) $ = (0, ZP.or)(...W.map((L) => ZP._`${z} === ${L}`));
                    else $ = ZP.nil;
                    if (K.length) $ = (0, ZP.or)($, ...K.map((L) => ZP._`${(0,t61.usePattern)(A,L)}.test(${z})`));
                    return (0, ZP.not)($)
                }

                function D(z) {
                    Q.code(ZP._`delete ${Z}[${z}]`)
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
                    if (typeof B == "object" && !(0, e61.alwaysValidSchema)(J, B)) {
                        let $ = Q.name("valid");
                        if (I.removeAdditional === "failing") E(z, $, !1), Q.if((0, ZP.not)($), () => {
                            A.reset(), D(z)
                        });
                        else if (E(z, $), !X) Q.if((0, ZP.not)($), () => Q.break())
                    }
                }

                function E(z, $, L) {
                    let N = {
                        keyword: "additionalProperties",
                        dataProp: z,
                        dataPropType: e61.Type.Str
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
    ntB.default = pa3
});
