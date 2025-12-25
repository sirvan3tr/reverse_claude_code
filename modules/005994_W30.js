var W30 = U((MtB) => {
    Object.defineProperty(MtB, "__esModule", {
        value: !0
    });
    MtB.validateAdditionalItems = void 0;
    var xBA = m8(),
        I30 = $7(),
        Fa3 = {
            message: ({
                params: {
                    len: A
                }
            }) => xBA.str`must NOT have more than ${A} items`,
            params: ({
                params: {
                    len: A
                }
            }) => xBA._`{limit: ${A}}`
        },
        Ea3 = {
            keyword: "additionalItems",
            type: "array",
            schemaType: ["boolean", "object"],
            before: "uniqueItems",
            error: Fa3,
            code(A) {
                let {
                    parentSchema: Q,
                    it: B
                } = A, {
                    items: G
                } = Q;
                if (!Array.isArray(G)) {
                    (0, I30.checkStrictMode)(B, '"additionalItems" is ignored when "items" is not an array of schemas');
                    return
                }
                OtB(A, G)
            }
        };

    function OtB(A, Q) {
        let {
            gen: B,
            schema: G,
            data: Z,
            keyword: Y,
            it: J
        } = A;
        J.items = !0;
        let X = B.const("len", xBA._`${Z}.length`);
        if (G === !1) A.setParams({
            len: Q.length
        }), A.pass(xBA._`${X} <= ${Q.length}`);
        else if (typeof G == "object" && !(0, I30.alwaysValidSchema)(J, G)) {
            let W = B.var("valid", xBA._`${X} <= ${Q.length}`);
            B.if((0, xBA.not)(W), () => I(W)), A.ok(W)
        }

        function I(W) {
            B.forRange("i", Q.length, X, (K) => {
                if (A.subschema({
                        keyword: Y,
                        dataProp: K,
                        dataPropType: I30.Type.Num
                    }, W), !J.allErrors) B.if((0, xBA.not)(W), () => B.break())
            })
        }
    }
    MtB.validateAdditionalItems = OtB;
    MtB.default = Ea3
});
