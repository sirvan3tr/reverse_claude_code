var z80 = U((DaB) => {
    Object.defineProperty(DaB, "__esModule", {
        value: !0
    });
    DaB.validateAdditionalItems = void 0;
    var RBA = P3(),
        E80 = C7(),
        pu3 = {
            message: ({
                params: {
                    len: A
                }
            }) => RBA.str`must NOT have more than ${A} items`,
            params: ({
                params: {
                    len: A
                }
            }) => RBA._`{limit: ${A}}`
        },
        cu3 = {
            keyword: "additionalItems",
            type: "array",
            schemaType: ["boolean", "object"],
            before: "uniqueItems",
            error: pu3,
            code(A) {
                let {
                    parentSchema: Q,
                    it: B
                } = A, {
                    items: G
                } = Q;
                if (!Array.isArray(G)) {
                    (0, E80.checkStrictMode)(B, '"additionalItems" is ignored when "items" is not an array of schemas');
                    return
                }
                HaB(A, G)
            }
        };

    function HaB(A, Q) {
        let {
            gen: B,
            schema: G,
            data: Z,
            keyword: Y,
            it: J
        } = A;
        J.items = !0;
        let X = B.const("len", RBA._`${Z}.length`);
        if (G === !1) A.setParams({
            len: Q.length
        }), A.pass(RBA._`${X} <= ${Q.length}`);
        else if (typeof G == "object" && !(0, E80.alwaysValidSchema)(J, G)) {
            let W = B.var("valid", RBA._`${X} <= ${Q.length}`);
            B.if((0, RBA.not)(W), () => I(W)), A.ok(W)
        }

        function I(W) {
            B.forRange("i", Q.length, X, (K) => {
                if (A.subschema({
                        keyword: Y,
                        dataProp: K,
                        dataPropType: E80.Type.Num
                    }, W), !J.allErrors) B.if((0, RBA.not)(W), () => B.break())
            })
        }
    }
    DaB.validateAdditionalItems = HaB;
    DaB.default = cu3
});
