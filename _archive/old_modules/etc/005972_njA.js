var njA = U(($rB) => {
    Object.defineProperty($rB, "__esModule", {
        value: !0
    });
    $rB.extendErrors = $rB.resetErrorsCount = $rB.reportExtraError = $rB.reportError = $rB.keyword$DataError = $rB.keywordError = void 0;
    var A7 = m8(),
        b61 = $7(),
        G$ = eu();
    $rB.keywordError = {
        message: ({
            keyword: A
        }) => A7.str`must pass "${A}" keyword validation`
    };
    $rB.keyword$DataError = {
        message: ({
            keyword: A,
            schemaType: Q
        }) => Q ? A7.str`"${A}" keyword must be ${Q} ($data)` : A7.str`"${A}" keyword is invalid ($data)`
    };

    function Gc3(A, Q = $rB.keywordError, B, G) {
        let {
            it: Z
        } = A, {
            gen: Y,
            compositeRule: J,
            allErrors: X
        } = Z, I = CrB(A, Q, B);
        if (G !== null && G !== void 0 ? G : J || X) ErB(Y, I);
        else zrB(Z, A7._`[${I}]`)
    }
    $rB.reportError = Gc3;

    function Zc3(A, Q = $rB.keywordError, B) {
        let {
            it: G
        } = A, {
            gen: Z,
            compositeRule: Y,
            allErrors: J
        } = G, X = CrB(A, Q, B);
        if (ErB(Z, X), !(Y || J)) zrB(G, G$.default.vErrors)
    }
    $rB.reportExtraError = Zc3;

    function Yc3(A, Q) {
        A.assign(G$.default.errors, Q), A.if(A7._`${G$.default.vErrors} !== null`, () => A.if(Q, () => A.assign(A7._`${G$.default.vErrors}.length`, Q), () => A.assign(G$.default.vErrors, null)))
    }
    $rB.resetErrorsCount = Yc3;

    function Jc3({
        gen: A,
        keyword: Q,
        schemaValue: B,
        data: G,
        errsCount: Z,
        it: Y
    }) {
        if (Z === void 0) throw Error("ajv implementation error");
        let J = A.name("err");
        A.forRange("i", Z, G$.default.errors, (X) => {
            if (A.const(J, A7._`${G$.default.vErrors}[${X}]`), A.if(A7._`${J}.instancePath === undefined`, () => A.assign(A7._`${J}.instancePath`, (0, A7.strConcat)(G$.default.instancePath, Y.errorPath))), A.assign(A7._`${J}.schemaPath`, A7.str`${Y.errSchemaPath}/${Q}`), Y.opts.verbose) A.assign(A7._`${J}.schema`, B), A.assign(A7._`${J}.data`, G)
        })
    }
    $rB.extendErrors = Jc3;

    function ErB(A, Q) {
        let B = A.const("err", Q);
        A.if(A7._`${G$.default.vErrors} === null`, () => A.assign(G$.default.vErrors, A7._`[${B}]`), A7._`${G$.default.vErrors}.push(${B})`), A.code(A7._`${G$.default.errors}++`)
    }

    function zrB(A, Q) {
        let {
            gen: B,
            validateName: G,
            schemaEnv: Z
        } = A;
        if (Z.$async) B.throw(A7._`new ${A.ValidationError}(${Q})`);
        else B.assign(A7._`${G}.errors`, Q), B.return(!1)
    }
    var jBA = {
        keyword: new A7.Name("keyword"),
        schemaPath: new A7.Name("schemaPath"),
        params: new A7.Name("params"),
        propertyName: new A7.Name("propertyName"),
        message: new A7.Name("message"),
        schema: new A7.Name("schema"),
        parentSchema: new A7.Name("parentSchema")
    };

    function CrB(A, Q, B) {
        let {
            createErrors: G
        } = A.it;
        if (G === !1) return A7._`{}`;
        return Xc3(A, Q, B)
    }

    function Xc3(A, Q, B = {}) {
        let {
            gen: G,
            it: Z
        } = A, Y = [Ic3(Z, B), Wc3(A, B)];
        return Kc3(A, Q, Y), G.object(...Y)
    }

    function Ic3({
        errorPath: A
    }, {
        instancePath: Q
    }) {
        let B = Q ? A7.str`${A}${(0,b61.getErrorPath)(Q,b61.Type.Str)}` : A;
        return [G$.default.instancePath, (0, A7.strConcat)(G$.default.instancePath, B)]
    }

    function Wc3({
        keyword: A,
        it: {
            errSchemaPath: Q
        }
    }, {
        schemaPath: B,
        parentSchema: G
    }) {
        let Z = G ? Q : A7.str`${Q}/${A}`;
        if (B) Z = A7.str`${Z}${(0,b61.getErrorPath)(B,b61.Type.Str)}`;
        return [jBA.schemaPath, Z]
    }

    function Kc3(A, {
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
        if (G.push([jBA.keyword, Z], [jBA.params, typeof Q == "function" ? Q(A) : Q || A7._`{}`]), I.messages) G.push([jBA.message, typeof B == "function" ? B(A) : B]);
        if (I.verbose) G.push([jBA.schema, J], [jBA.parentSchema, A7._`${K}${V}`], [G$.default.data, Y]);
        if (W) G.push([jBA.propertyName, W])
    }
});
