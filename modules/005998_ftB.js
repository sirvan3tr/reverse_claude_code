var ftB = U((btB) => {
    Object.defineProperty(btB, "__esModule", {
        value: !0
    });
    var qR = m8(),
        s61 = $7(),
        Ta3 = {
            message: ({
                params: {
                    min: A,
                    max: Q
                }
            }) => Q === void 0 ? qR.str`must contain at least ${A} valid item(s)` : qR.str`must contain at least ${A} and no more than ${Q} valid item(s)`,
            params: ({
                params: {
                    min: A,
                    max: Q
                }
            }) => Q === void 0 ? qR._`{minContains: ${A}}` : qR._`{minContains: ${A}, maxContains: ${Q}}`
        },
        Pa3 = {
            keyword: "contains",
            type: "array",
            schemaType: ["object", "boolean"],
            before: "uniqueItems",
            trackErrors: !0,
            error: Ta3,
            code(A) {
                let {
                    gen: Q,
                    schema: B,
                    parentSchema: G,
                    data: Z,
                    it: Y
                } = A, J, X, {
                    minContains: I,
                    maxContains: W
                } = G;
                if (Y.opts.next) J = I === void 0 ? 1 : I, X = W;
                else J = 1;
                let K = Q.const("len", qR._`${Z}.length`);
                if (A.setParams({
                        min: J,
                        max: X
                    }), X === void 0 && J === 0) {
                    (0, s61.checkStrictMode)(Y, '"minContains" == 0 without "maxContains": "contains" keyword ignored');
                    return
                }
                if (X !== void 0 && J > X) {
                    (0, s61.checkStrictMode)(Y, '"minContains" > "maxContains" is always invalid'), A.fail();
                    return
                }
                if ((0, s61.alwaysValidSchema)(Y, B)) {
                    let E = qR._`${K} >= ${J}`;
                    if (X !== void 0) E = qR._`${E} && ${K} <= ${X}`;
                    A.pass(E);
                    return
                }
                Y.items = !0;
                let V = Q.name("valid");
                if (X === void 0 && J === 1) D(V, () => Q.if(V, () => Q.break()));
                else if (J === 0) {
                    if (Q.let(V, !0), X !== void 0) Q.if(qR._`${Z}.length > 0`, H)
                } else Q.let(V, !1), H();
                A.result(V, () => A.reset());

                function H() {
                    let E = Q.name("_valid"),
                        z = Q.let("count", 0);
                    D(E, () => Q.if(E, () => F(z)))
                }

                function D(E, z) {
                    Q.forRange("i", 0, K, ($) => {
                        A.subschema({
                            keyword: "contains",
                            dataProp: $,
                            dataPropType: s61.Type.Num,
                            compositeRule: !0
                        }, E), z()
                    })
                }

                function F(E) {
                    if (Q.code(qR._`${E}++`), X === void 0) Q.if(qR._`${E} >= ${J}`, () => Q.assign(V, !0).break());
                    else if (Q.if(qR._`${E} > ${X}`, () => Q.assign(V, !1).break()), J === 1) Q.assign(V, !0);
                    else Q.if(qR._`${E} >= ${J}`, () => Q.assign(V, !0))
                }
            }
        };
    btB.default = Pa3
});
