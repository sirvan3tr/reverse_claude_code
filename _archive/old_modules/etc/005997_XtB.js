var XtB = U((JtB) => {
    Object.defineProperty(JtB, "__esModule", {
        value: !0
    });
    var Rn3 = wR(),
        a61 = m8(),
        _n3 = {
            message: ({
                schemaCode: A
            }) => a61.str`must match pattern "${A}"`,
            params: ({
                schemaCode: A
            }) => a61._`{pattern: ${A}}`
        },
        jn3 = {
            keyword: "pattern",
            type: "string",
            schemaType: "string",
            $data: !0,
            error: _n3,
            code(A) {
                let {
                    data: Q,
                    $data: B,
                    schema: G,
                    schemaCode: Z,
                    it: Y
                } = A, J = Y.opts.unicodeRegExp ? "u" : "", X = B ? a61._`(new RegExp(${Z}, ${J}))` : (0, Rn3.usePattern)(A, G);
                A.fail$data(a61._`!${X}.test(${Q})`)
            }
        };
    JtB.default = jn3
});
