var onB = U((anB) => {
    Object.defineProperty(anB, "__esModule", {
        value: !0
    });
    var Qu3 = $R(),
        E61 = P3(),
        Bu3 = {
            message: ({
                schemaCode: A
            }) => E61.str`must match pattern "${A}"`,
            params: ({
                schemaCode: A
            }) => E61._`{pattern: ${A}}`
        },
        Gu3 = {
            keyword: "pattern",
            type: "string",
            schemaType: "string",
            $data: !0,
            error: Bu3,
            code(A) {
                let {
                    data: Q,
                    $data: B,
                    schema: G,
                    schemaCode: Z,
                    it: Y
                } = A, J = Y.opts.unicodeRegExp ? "u" : "", X = B ? E61._`(new RegExp(${Z}, ${J}))` : (0, Qu3.usePattern)(A, G);
                A.fail$data(E61._`!${X}.test(${Q})`)
            }
        };
    anB.default = Gu3
});
