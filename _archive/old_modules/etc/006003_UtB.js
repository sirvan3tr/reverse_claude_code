var UtB = U(($tB) => {
    Object.defineProperty($tB, "__esModule", {
        value: !0
    });
    var X30 = m8(),
        in3 = $7(),
        nn3 = o61(),
        an3 = {
            message: "must be equal to constant",
            params: ({
                schemaCode: A
            }) => X30._`{allowedValue: ${A}}`
        },
        on3 = {
            keyword: "const",
            $data: !0,
            error: an3,
            code(A) {
                let {
                    gen: Q,
                    data: B,
                    $data: G,
                    schemaCode: Z,
                    schema: Y
                } = A;
                if (G || Y && typeof Y == "object") A.fail$data(X30._`!${(0,in3.useFunc)(Q,nn3.default)}(${B}, ${Z})`);
                else A.fail(X30._`${Y} !== ${B}`)
            }
        };
    $tB.default = on3
});
