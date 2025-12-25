var CiB = U((EiB) => {
    Object.defineProperty(EiB, "__esModule", {
        value: !0
    });
    EiB.validateKeywordUsage = EiB.validSchemaType = EiB.funcKeywordCode = EiB.macroKeywordCode = void 0;
    var B$ = P3(),
        LBA = au(),
        zf3 = $R(),
        Cf3 = MjA();

    function $f3(A, Q) {
        let {
            gen: B,
            keyword: G,
            schema: Z,
            parentSchema: Y,
            it: J
        } = A, X = Q.macro.call(J.self, Z, Y, J), I = FiB(B, G, X);
        if (J.opts.validateSchema !== !1) J.self.validateSchema(X, !0);
        let W = B.name("valid");
        A.subschema({
            schema: X,
            schemaPath: B$.nil,
            errSchemaPath: `${J.errSchemaPath}/${G}`,
            topSchemaRef: I,
            compositeRule: !0
        }, W), A.pass(W, () => A.error(!0))
    }
    EiB.macroKeywordCode = $f3;

    function Uf3(A, Q) {
        var B;
        let {
            gen: G,
            keyword: Z,
            schema: Y,
            parentSchema: J,
            $data: X,
            it: I
        } = A;
        qf3(I, Q);
        let W = !X && Q.compile ? Q.compile.call(I.self, Y, J, I) : Q.validate,
            K = FiB(G, Z, W),
            V = G.let("valid");
        A.block$data(V, H), A.ok((B = Q.valid) !== null && B !== void 0 ? B : V);

        function H() {
            if (Q.errors === !1) {
                if (E(), Q.modifying) DiB(A);
                z(() => A.error())
            } else {
                let $ = Q.async ? D() : F();
                if (Q.modifying) DiB(A);
                z(() => wf3(A, $))
            }
        }

        function D() {
            let $ = G.let("ruleErrs", null);
            return G.try(() => E(B$._`await `), (L) => G.assign(V, !1).if(B$._`${L} instanceof ${I.ValidationError}`, () => G.assign($, B$._`${L}.errors`), () => G.throw(L))), $
        }

        function F() {
            let $ = B$._`${K}.errors`;
            return G.assign($, null), E(B$.nil), $
        }

        function E($ = Q.async ? B$._`await ` : B$.nil) {
            let L = I.opts.passContext ? LBA.default.this : LBA.default.self,
                N = !(("compile" in Q) && !X || Q.schema === !1);
            G.assign(V, B$._`${$}${(0,zf3.callValidateCode)(A,K,L,N)}`, Q.modifying)
        }

        function z($) {
            var L;
            G.if((0, B$.not)((L = Q.valid) !== null && L !== void 0 ? L : V), $)
        }
    }
    EiB.funcKeywordCode = Uf3;

    function DiB(A) {
        let {
            gen: Q,
            data: B,
            it: G
        } = A;
        Q.if(G.parentData, () => Q.assign(B, B$._`${G.parentData}[${G.parentDataProperty}]`))
    }

    function wf3(A, Q) {
        let {
            gen: B
        } = A;
        B.if(B$._`Array.isArray(${Q})`, () => {
            B.assign(LBA.default.vErrors, B$._`${LBA.default.vErrors} === null ? ${Q} : ${LBA.default.vErrors}.concat(${Q})`).assign(LBA.default.errors, B$._`${LBA.default.vErrors}.length`), (0, Cf3.extendErrors)(A)
        }, () => A.error())
    }

    function qf3({
        schemaEnv: A
    }, Q) {
        if (Q.async && !A.$async) throw Error("async keyword in sync schema")
    }

    function FiB(A, Q, B) {
        if (B === void 0) throw Error(`keyword "${Q}" failed to compile`);
        return A.scopeValue("keyword", typeof B == "function" ? {
            ref: B
        } : {
            ref: B,
            code: (0, B$.stringify)(B)
        })
    }

    function Nf3(A, Q, B = !1) {
        return !Q.length || Q.some((G) => G === "array" ? Array.isArray(A) : G === "object" ? A && typeof A == "object" && !Array.isArray(A) : typeof A == G || B && typeof A > "u")
    }
    EiB.validSchemaType = Nf3;

    function Lf3({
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
    EiB.validateKeywordUsage = Lf3
});
