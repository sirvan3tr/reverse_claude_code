var ktB = U((vtB) => {
    Object.defineProperty(vtB, "__esModule", {
        value: !0
    });
    var ytB = m8(),
        La3 = $7(),
        Oa3 = wR(),
        Ma3 = W30(),
        Ra3 = {
            message: ({
                params: {
                    len: A
                }
            }) => ytB.str`must NOT have more than ${A} items`,
            params: ({
                params: {
                    len: A
                }
            }) => ytB._`{limit: ${A}}`
        },
        _a3 = {
            keyword: "items",
            type: "array",
            schemaType: ["object", "boolean"],
            before: "uniqueItems",
            error: Ra3,
            code(A) {
                let {
                    schema: Q,
                    parentSchema: B,
                    it: G
                } = A, {
                    prefixItems: Z
                } = B;
                if (G.items = !0, (0, La3.alwaysValidSchema)(G, Q)) return;
                if (Z)(0, Ma3.validateAdditionalItems)(A, Z);
                else A.ok((0, Oa3.validateArray)(A))
            }
        };
    vtB.default = _a3
});
