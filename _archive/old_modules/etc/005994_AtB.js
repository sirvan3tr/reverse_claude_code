var AtB = U((esB) => {
    Object.defineProperty(esB, "__esModule", {
        value: !0
    });
    var GTA = m8(),
        Cn3 = {
            message: ({
                schemaCode: A
            }) => GTA.str`must be multiple of ${A}`,
            params: ({
                schemaCode: A
            }) => GTA._`{multipleOf: ${A}}`
        },
        $n3 = {
            keyword: "multipleOf",
            type: "number",
            schemaType: "number",
            $data: !0,
            error: Cn3,
            code(A) {
                let {
                    gen: Q,
                    data: B,
                    schemaCode: G,
                    it: Z
                } = A, Y = Z.opts.multipleOfPrecision, J = Q.let("res"), X = Y ? GTA._`Math.abs(Math.round(${J}) - ${J}) > 1e-${Y}` : GTA._`${J} !== parseInt(${J})`;
                A.fail$data(GTA._`(${G} === 0 || (${J} = ${B}/${G}, ${X}))`)
            }
        };
    esB.default = $n3
});
