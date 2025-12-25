var SaB = U((jaB) => {
    Object.defineProperty(jaB, "__esModule", {
        value: !0
    });
    jaB.validateSchemaDeps = jaB.validatePropertyDeps = jaB.error = void 0;
    var $80 = P3(),
        Xm3 = C7(),
        djA = $R();
    jaB.error = {
        message: ({
            params: {
                property: A,
                depsCount: Q,
                deps: B
            }
        }) => {
            let G = Q === 1 ? "property" : "properties";
            return $80.str`must have ${G} ${B} when property ${A} is present`
        },
        params: ({
            params: {
                property: A,
                depsCount: Q,
                deps: B,
                missingProperty: G
            }
        }) => $80._`{property: ${A},
    missingProperty: ${G},
    depsCount: ${Q},
    deps: ${B}}`
    };
    var Im3 = {
        keyword: "dependencies",
        type: "object",
        schemaType: "object",
        error: jaB.error,
        code(A) {
            let [Q, B] = Wm3(A);
            RaB(A, Q), _aB(A, B)
        }
    };

    function Wm3({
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

    function RaB(A, Q = A.schema) {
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
            let I = (0, djA.propertyInData)(B, G, J, Z.opts.ownProperties);
            if (A.setParams({
                    property: J,
                    depsCount: X.length,
                    deps: X.join(", ")
                }), Z.allErrors) B.if(I, () => {
                for (let W of X)(0, djA.checkReportMissingProp)(A, W)
            });
            else B.if($80._`${I} && (${(0,djA.checkMissingProp)(A,X,Y)})`), (0, djA.reportMissingProp)(A, Y), B.else()
        }
    }
    jaB.validatePropertyDeps = RaB;

    function _aB(A, Q = A.schema) {
        let {
            gen: B,
            data: G,
            keyword: Z,
            it: Y
        } = A, J = B.name("valid");
        for (let X in Q) {
            if ((0, Xm3.alwaysValidSchema)(Y, Q[X])) continue;
            B.if((0, djA.propertyInData)(B, G, X, Y.opts.ownProperties), () => {
                let I = A.subschema({
                    keyword: Z,
                    schemaProp: X
                }, J);
                A.mergeValidEvaluated(I, J)
            }, () => B.var(J, !0)), A.ok(J)
        }
    }
    jaB.validateSchemaDeps = _aB;
    jaB.default = Im3
});
