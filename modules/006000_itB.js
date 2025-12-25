var itB = U((ltB) => {
    Object.defineProperty(ltB, "__esModule", {
        value: !0
    });
    var ctB = m8(),
        fa3 = $7(),
        ha3 = {
            message: "property name must be valid",
            params: ({
                params: A
            }) => ctB._`{propertyName: ${A.propertyName}}`
        },
        ga3 = {
            keyword: "propertyNames",
            type: "object",
            schemaType: ["object", "boolean"],
            error: ha3,
            code(A) {
                let {
                    gen: Q,
                    schema: B,
                    data: G,
                    it: Z
                } = A;
                if ((0, fa3.alwaysValidSchema)(Z, B)) return;
                let Y = Q.name("valid");
                Q.forIn("key", G, (J) => {
                    A.setParams({
                        propertyName: J
                    }), A.subschema({
                        keyword: "propertyNames",
                        data: J,
                        dataTypes: ["string"],
                        propertyName: J,
                        compositeRule: !0
                    }, Y), Q.if((0, ctB.not)(Y), () => {
                        if (A.error(!0), !Z.allErrors) Q.break()
                    })
                }), A.ok(Y)
            }
        };
    ltB.default = ga3
});
