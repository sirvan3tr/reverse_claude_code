var XaB = U((JaB) => {
    Object.defineProperty(JaB, "__esModule", {
        value: !0
    });
    var F80 = P3(),
        qu3 = C7(),
        Nu3 = z61(),
        Lu3 = {
            message: "must be equal to constant",
            params: ({
                schemaCode: A
            }) => F80._`{allowedValue: ${A}}`
        },
        Ou3 = {
            keyword: "const",
            $data: !0,
            error: Lu3,
            code(A) {
                let {
                    gen: Q,
                    data: B,
                    $data: G,
                    schemaCode: Z,
                    schema: Y
                } = A;
                if (G || Y && typeof Y == "object") A.fail$data(F80._`!${(0,qu3.useFunc)(Q,Nu3.default)}(${B}, ${Z})`);
                else A.fail(F80._`${Y} !== ${B}`)
            }
        };
    JaB.default = Ou3
});
