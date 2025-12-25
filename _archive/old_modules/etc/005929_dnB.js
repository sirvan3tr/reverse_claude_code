var dnB = U((mnB) => {
    Object.defineProperty(mnB, "__esModule", {
        value: !0
    });
    var bjA = P3(),
        ig3 = {
            message: ({
                schemaCode: A
            }) => bjA.str`must be multiple of ${A}`,
            params: ({
                schemaCode: A
            }) => bjA._`{multipleOf: ${A}}`
        },
        ng3 = {
            keyword: "multipleOf",
            type: "number",
            schemaType: "number",
            $data: !0,
            error: ig3,
            code(A) {
                let {
                    gen: Q,
                    data: B,
                    schemaCode: G,
                    it: Z
                } = A, Y = Z.opts.multipleOfPrecision, J = Q.let("res"), X = Y ? bjA._`Math.abs(Math.round(${J}) - ${J}) > 1e-${Y}` : bjA._`${J} !== parseInt(${J})`;
                A.fail$data(bjA._`(${G} === 0 || (${J} = ${B}/${G}, ${X}))`)
            }
        };
    mnB.default = ng3
});
