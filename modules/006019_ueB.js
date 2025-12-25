var ueB = U((geB) => {
    Object.defineProperty(geB, "__esModule", {
        value: !0
    });
    geB.formatLimitDefinition = void 0;
    var Xr3 = heB(),
        YP = m8(),
        ja = YP.operators,
        Z81 = {
            formatMaximum: {
                okStr: "<=",
                ok: ja.LTE,
                fail: ja.GT
            },
            formatMinimum: {
                okStr: ">=",
                ok: ja.GTE,
                fail: ja.LT
            },
            formatExclusiveMaximum: {
                okStr: "<",
                ok: ja.LT,
                fail: ja.GTE
            },
            formatExclusiveMinimum: {
                okStr: ">",
                ok: ja.GT,
                fail: ja.LTE
            }
        },
        Ir3 = {
            message: ({
                keyword: A,
                schemaCode: Q
            }) => YP.str`should be ${Z81[A].okStr} ${Q}`,
            params: ({
                keyword: A,
                schemaCode: Q
            }) => YP._`{comparison: ${Z81[A].okStr}, limit: ${Q}}`
        };
    geB.formatLimitDefinition = {
        keyword: Object.keys(Z81),
        type: "string",
        schemaType: "string",
        $data: !0,
        error: Ir3,
        code(A) {
            let {
                gen: Q,
                data: B,
                schemaCode: G,
                keyword: Z,
                it: Y
            } = A, {
                opts: J,
                self: X
            } = Y;
            if (!J.validateFormats) return;
            let I = new Xr3.KeywordCxt(Y, X.RULES.all.format.definition, "format");
            if (I.$data) W();
            else K();

            function W() {
                let H = Q.scopeValue("formats", {
                        ref: X.formats,
                        code: J.code.formats
                    }),
                    D = Q.const("fmt", YP._`${H}[${I.schemaCode}]`);
                A.fail$data((0, YP.or)(YP._`typeof ${D} != "object"`, YP._`${D} instanceof RegExp`, YP._`typeof ${D}.compare != "function"`, V(D)))
            }

            function K() {
                let H = I.schema,
                    D = X.formats[H];
                if (!D || D === !0) return;
                if (typeof D != "object" || D instanceof RegExp || typeof D.compare != "function") throw Error(`"${Z}": format "${H}" does not define "compare" function`);
                let F = Q.scopeValue("formats", {
                    key: H,
                    ref: D,
                    code: J.code.formats ? YP._`${J.code.formats}${(0,YP.getProperty)(H)}` : void 0
                });
                A.fail$data(V(F))
            }

            function V(H) {
                return YP._`${H}.compare(${B}, ${G}) ${Z81[Z].fail} 0`
            }
        },
        dependencies: ["format"]
    };
    var Wr3 = (A) => {
        return A.addKeyword(geB.formatLimitDefinition), A
    };
    geB.default = Wr3
});
