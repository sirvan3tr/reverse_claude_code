var ptB = U((utB) => {
    Object.defineProperty(utB, "__esModule", {
        value: !0
    });
    utB.validateSchemaDeps = utB.validatePropertyDeps = utB.error = void 0;
    var V30 = m8(),
        xa3 = $7(),
        WTA = wR();
    utB.error = {
        message: ({
            params: {
                property: A,
                depsCount: Q,
                deps: B
            }
        }) => {
            let G = Q === 1 ? "property" : "properties";
            return V30.str`must have ${G} ${B} when property ${A} is present`
        },
        params: ({
            params: {
                property: A,
                depsCount: Q,
                deps: B,
                missingProperty: G
            }
        }) => V30._`{property: ${A},
    missingProperty: ${G},
    depsCount: ${Q},
    deps: ${B}}`
    };
    var ya3 = {
        keyword: "dependencies",
        type: "object",
        schemaType: "object",
        error: utB.error,
        code(A) {
            let [Q, B] = va3(A);
            htB(A, Q), gtB(A, B)
        }
    };

    function va3({
        schema: A
    }) {
        let Q = {},
            B = {};
        for (let G in A) {
            if (G === "__proto__") continue;
            let Z = Array.isArray(A[G]) ? Q : B;
            Z[G] = A[G]
        }
        return [Q, B]
    }

    function htB(A, Q = A.schema) {
        let {
            gen: B,
            data: G,
            it: Z
        } = A;
        if (Object.keys(Q).length === 0) return;
        let Y = B.let("missing");
        for (let J in Q) {
            let X = Q[J];
            if (X.length === 0) continue;
            let I = (0, WTA.propertyInData)(B, G, J, Z.opts.ownProperties);
            if (A.setParams({
                    property: J,
                    depsCount: X.length,
                    deps: X.join(", ")
                }), Z.allErrors) B.if(I, () => {
                for (let W of X)(0, WTA.checkReportMissingProp)(A, W)
            });
            else B.if(V30._`${I} && (${(0,WTA.checkMissingProp)(A,X,Y)})`), (0, WTA.reportMissingProp)(A, Y), B.else()
        }
    }
    utB.validatePropertyDeps = htB;

    function gtB(A, Q = A.schema) {
        let {
            gen: B,
            data: G,
            keyword: Z,
            it: Y
        } = A, J = B.name("valid");
        for (let X in Q) {
            if ((0, xa3.alwaysValidSchema)(Y, Q[X])) continue;
            B.if((0, WTA.propertyInData)(B, G, X, Y.opts.ownProperties), () => {
                let I = A.subschema({
                    keyword: Z,
                    schemaProp: X
                }, J);
                A.mergeValidEvaluated(I, J)
            }, () => B.var(J, !0)), A.ok(J)
        }
    }
    utB.validateSchemaDeps = gtB;
    utB.default = ya3
});
