var MjA = U((dlB) => {
    Object.defineProperty(dlB, "__esModule", {
        value: !0
    });
    dlB.extendErrors = dlB.resetErrorsCount = dlB.reportExtraError = dlB.reportError = dlB.keyword$DataError = dlB.keywordError = void 0;
    var e5 = P3(),
        A61 = C7(),
        Q$ = au();
    dlB.keywordError = {
        message: ({
            keyword: A
        }) => e5.str`must pass "${A}" keyword validation`
    };
    dlB.keyword$DataError = {
        message: ({
            keyword: A,
            schemaType: Q
        }) => Q ? e5.str`"${A}" keyword must be ${Q} ($data)` : e5.str`"${A}" keyword is invalid ($data)`
    };

    function Bb3(A, Q = dlB.keywordError, B, G) {
        let {
            it: Z
        } = A, {
            gen: Y,
            compositeRule: J,
            allErrors: X
        } = Z, I = mlB(A, Q, B);
        if (G !== null && G !== void 0 ? G : J || X) glB(Y, I);
        else ulB(Z, e5._`[${I}]`)
    }
    dlB.reportError = Bb3;

    function Gb3(A, Q = dlB.keywordError, B) {
        let {
            it: G
        } = A, {
            gen: Z,
            compositeRule: Y,
            allErrors: J
        } = G, X = mlB(A, Q, B);
        if (glB(Z, X), !(Y || J)) ulB(G, Q$.default.vErrors)
    }
    dlB.reportExtraError = Gb3;

    function Zb3(A, Q) {
        A.assign(Q$.default.errors, Q), A.if(e5._`${Q$.default.vErrors} !== null`, () => A.if(Q, () => A.assign(e5._`${Q$.default.vErrors}.length`, Q), () => A.assign(Q$.default.vErrors, null)))
    }
    dlB.resetErrorsCount = Zb3;

    function Yb3({
        gen: A,
        keyword: Q,
        schemaValue: B,
        data: G,
        errsCount: Z,
        it: Y
    }) {
        if (Z === void 0) throw Error("ajv implementation error");
        let J = A.name("err");
        A.forRange("i", Z, Q$.default.errors, (X) => {
            if (A.const(J, e5._`${Q$.default.vErrors}[${X}]`), A.if(e5._`${J}.instancePath === undefined`, () => A.assign(e5._`${J}.instancePath`, (0, e5.strConcat)(Q$.default.instancePath, Y.errorPath))), A.assign(e5._`${J}.schemaPath`, e5.str`${Y.errSchemaPath}/${Q}`), Y.opts.verbose) A.assign(e5._`${J}.schema`, B), A.assign(e5._`${J}.data`, G)
        })
    }
    dlB.extendErrors = Yb3;

    function glB(A, Q) {
        let B = A.const("err", Q);
        A.if(e5._`${Q$.default.vErrors} === null`, () => A.assign(Q$.default.vErrors, e5._`[${B}]`), e5._`${Q$.default.vErrors}.push(${B})`), A.code(e5._`${Q$.default.errors}++`)
    }

    function ulB(A, Q) {
        let {
            gen: B,
            validateName: G,
            schemaEnv: Z
        } = A;
        if (Z.$async) B.throw(e5._`new ${A.ValidationError}(${Q})`);
        else B.assign(e5._`${G}.errors`, Q), B.return(!1)
    }
    var NBA = {
        keyword: new e5.Name("keyword"),
        schemaPath: new e5.Name("schemaPath"),
        params: new e5.Name("params"),
        propertyName: new e5.Name("propertyName"),
        message: new e5.Name("message"),
        schema: new e5.Name("schema"),
        parentSchema: new e5.Name("parentSchema")
    };

    function mlB(A, Q, B) {
        let {
            createErrors: G
        } = A.it;
        if (G === !1) return e5._`{}`;
        return Jb3(A, Q, B)
    }

    function Jb3(A, Q, B = {}) {
        let {
            gen: G,
            it: Z
        } = A, Y = [Xb3(Z, B), Ib3(A, B)];
        return Wb3(A, Q, Y), G.object(...Y)
    }

    function Xb3({
        errorPath: A
    }, {
        instancePath: Q
    }) {
        let B = Q ? e5.str`${A}${(0,A61.getErrorPath)(Q,A61.Type.Str)}` : A;
        return [Q$.default.instancePath, (0, e5.strConcat)(Q$.default.instancePath, B)]
    }

    function Ib3({
        keyword: A,
        it: {
            errSchemaPath: Q
        }
    }, {
        schemaPath: B,
        parentSchema: G
    }) {
        let Z = G ? Q : e5.str`${Q}/${A}`;
        if (B) Z = e5.str`${Z}${(0,A61.getErrorPath)(B,A61.Type.Str)}`;
        return [NBA.schemaPath, Z]
    }

    function Wb3(A, {
        params: Q,
        message: B
    }, G) {
        let {
            keyword: Z,
            data: Y,
            schemaValue: J,
            it: X
        } = A, {
            opts: I,
            propertyName: W,
            topSchemaRef: K,
            schemaPath: V
        } = X;
        if (G.push([NBA.keyword, Z], [NBA.params, typeof Q == "function" ? Q(A) : Q || e5._`{}`]), I.messages) G.push([NBA.message, typeof B == "function" ? B(A) : B]);
        if (I.verbose) G.push([NBA.schema, J], [NBA.parentSchema, e5._`${K}${V}`], [Q$.default.data, Y]);
        if (W) G.push([NBA.propertyName, W])
    }
});
