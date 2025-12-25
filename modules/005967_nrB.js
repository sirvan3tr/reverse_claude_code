var nrB = U((lrB) => {
    Object.defineProperty(lrB, "__esModule", {
        value: !0
    });
    lrB.validateKeywordUsage = lrB.validSchemaType = lrB.funcKeywordCode = lrB.macroKeywordCode = void 0;
    var Z$ = m8(),
        TBA = eu(),
        Cl3 = wR(),
        $l3 = njA();

    function Ul3(A, Q) {
        let {
            gen: B,
            keyword: G,
            schema: Z,
            parentSchema: Y,
            it: J
        } = A, X = Q.macro.call(J.self, Z, Y, J), I = crB(B, G, X);
        if (J.opts.validateSchema !== !1) J.self.validateSchema(X, !0);
        let W = B.name("valid");
        A.subschema({
            schema: X,
            schemaPath: Z$.nil,
            errSchemaPath: `${J.errSchemaPath}/${G}`,
            topSchemaRef: I,
            compositeRule: !0
        }, W), A.pass(W, () => A.error(!0))
    }
    lrB.macroKeywordCode = Ul3;

    function wl3(A, Q) {
        var B;
        let {
            gen: G,
            keyword: Z,
            schema: Y,
            parentSchema: J,
            $data: X,
            it: I
        } = A;
        Nl3(I, Q);
        let W = !X && Q.compile ? Q.compile.call(I.self, Y, J, I) : Q.validate,
            K = crB(G, Z, W),
            V = G.let("valid");
        A.block$data(V, H), A.ok((B = Q.valid) !== null && B !== void 0 ? B : V);

        function H() {
            if (Q.errors === !1) {
                if (E(), Q.modifying) prB(A);
                z(() => A.error())
            } else {
                let $ = Q.async ? D() : F();
                if (Q.modifying) prB(A);
                z(() => ql3(A, $))
            }
        }

        function D() {
            let $ = G.let("ruleErrs", null);
            return G.try(() => E(Z$._`await `), (L) => G.assign(V, !1).if(Z$._`${L} instanceof ${I.ValidationError}`, () => G.assign($, Z$._`${L}.errors`), () => G.throw(L))), $
        }

        function F() {
            let $ = Z$._`${K}.errors`;
            return G.assign($, null), E(Z$.nil), $
        }

        function E($ = Q.async ? Z$._`await ` : Z$.nil) {
            let L = I.opts.passContext ? TBA.default.this : TBA.default.self,
                N = !(("compile" in Q) && !X || Q.schema === !1);
            G.assign(V, Z$._`${$}${(0,Cl3.callValidateCode)(A,K,L,N)}`, Q.modifying)
        }

        function z($) {
            var L;
            G.if((0, Z$.not)((L = Q.valid) !== null && L !== void 0 ? L : V), $)
        }
    }
    lrB.funcKeywordCode = wl3;

    function prB(A) {
        let {
            gen: Q,
            data: B,
            it: G
        } = A;
        Q.if(G.parentData, () => Q.assign(B, Z$._`${G.parentData}[${G.parentDataProperty}]`))
    }

    function ql3(A, Q) {
        let {
            gen: B
        } = A;
        B.if(Z$._`Array.isArray(${Q})`, () => {
            B.assign(TBA.default.vErrors, Z$._`${TBA.default.vErrors} === null ? ${Q} : ${TBA.default.vErrors}.concat(${Q})`).assign(TBA.default.errors, Z$._`${TBA.default.vErrors}.length`), (0, $l3.extendErrors)(A)
        }, () => A.error())
    }

    function Nl3({
        schemaEnv: A
    }, Q) {
        if (Q.async && !A.$async) throw Error("async keyword in sync schema")
    }

    function crB(A, Q, B) {
        if (B === void 0) throw Error(`keyword "${Q}" failed to compile`);
        return A.scopeValue("keyword", typeof B == "function" ? {
            ref: B
        } : {
            ref: B,
            code: (0, Z$.stringify)(B)
        })
    }

    function Ll3(A, Q, B = !1) {
        return !Q.length || Q.some((G) => G === "array" ? Array.isArray(A) : G === "object" ? A && typeof A == "object" && !Array.isArray(A) : typeof A == G || B && typeof A > "u")
    }
    lrB.validSchemaType = Ll3;

    function Ol3({
        schema: A,
        opts: Q,
        self: B,
        errSchemaPath: G
    }, Z, Y) {
        if (Array.isArray(Z.keyword) ? !Z.keyword.includes(Y) : Z.keyword !== Y) throw Error("ajv implementation error");
        let J = Z.dependencies;
        if (J === null || J === void 0 ? void 0 : J.some((X) => !Object.prototype.hasOwnProperty.call(A, X))) throw Error(`parent schema must have dependencies of ${Y}: ${J.join(",")}`);
        if (Z.validateSchema) {
            if (!Z.validateSchema(A[Y])) {
                let I = `keyword "${Y}" value is invalid at path "${G}": ` + B.errorsText(Z.validateSchema.errors);
                if (Q.validateSchema === "log") B.logger.error(I);
                else throw Error(I)
            }
        }
    }
    lrB.validateKeywordUsage = Ol3
});
