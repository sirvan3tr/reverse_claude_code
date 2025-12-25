var LaB = U((NaB) => {
    Object.defineProperty(NaB, "__esModule", {
        value: !0
    });
    var qaB = P3(),
        tu3 = C7(),
        eu3 = $R(),
        Am3 = z80(),
        Qm3 = {
            message: ({
                params: {
                    len: A
                }
            }) => qaB.str`must NOT have more than ${A} items`,
            params: ({
                params: {
                    len: A
                }
            }) => qaB._`{limit: ${A}}`
        },
        Bm3 = {
            keyword: "items",
            type: "array",
            schemaType: ["object", "boolean"],
            before: "uniqueItems",
            error: Qm3,
            code(A) {
                let {
                    schema: Q,
                    parentSchema: B,
                    it: G
                } = A, {
                    prefixItems: Z
                } = B;
                if (G.items = !0, (0, tu3.alwaysValidSchema)(G, Q)) return;
                if (Z)(0, Am3.validateAdditionalItems)(A, Z);
                else A.ok((0, eu3.validateArray)(A))
            }
        };
    NaB.default = Bm3
});
