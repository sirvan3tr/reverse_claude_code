var vaB = U((yaB) => {
    Object.defineProperty(yaB, "__esModule", {
        value: !0
    });
    var xaB = P3(),
        Hm3 = C7(),
        Dm3 = {
            message: "property name must be valid",
            params: ({
                params: A
            }) => xaB._`{propertyName: ${A.propertyName}}`
        },
        Fm3 = {
            keyword: "propertyNames",
            type: "object",
            schemaType: ["object", "boolean"],
            error: Dm3,
            code(A) {
                let {
                    gen: Q,
                    schema: B,
                    data: G,
                    it: Z
                } = A;
                if ((0, Hm3.alwaysValidSchema)(Z, B)) return;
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
                    }, Y), Q.if((0, xaB.not)(Y), () => {
                        if (A.error(!0), !Z.allErrors) Q.break()
                    })
                }), A.ok(Y)
            }
        };
    yaB.default = Fm3
});
