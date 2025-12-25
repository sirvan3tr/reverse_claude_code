var PjA = U((ciB) => {
    Object.defineProperty(ciB, "__esModule", {
        value: !0
    });
    ciB.getData = ciB.KeywordCxt = ciB.validateFunctionCode = void 0;
    var viB = nlB(),
        PiB = RjA(),
        A80 = l60(),
        B61 = RjA(),
        af3 = IiB(),
        TjA = CiB(),
        e60 = qiB(),
        L9 = P3(),
        U6 = au(),
        of3 = _jA(),
        ou = C7(),
        jjA = MjA();

    function rf3(A) {
        if (fiB(A)) {
            if (hiB(A), biB(A)) {
                ef3(A);
                return
            }
        }
        kiB(A, () => (0, viB.topBoolOrEmptySchema)(A))
    }
    ciB.validateFunctionCode = rf3;

    function kiB({
        gen: A,
        validateName: Q,
        schema: B,
        schemaEnv: G,
        opts: Z
    }, Y) {
        if (Z.code.es5) A.func(Q, L9._`${U6.default.data}, ${U6.default.valCxt}`, G.$async, () => {
            A.code(L9._`"use strict"; ${SiB(B,Z)}`), tf3(A, Z), A.code(Y)
        });
        else A.func(Q, L9._`${U6.default.data}, ${sf3(Z)}`, G.$async, () => A.code(SiB(B, Z)).code(Y))
    }

    function sf3(A) {
        return L9._`{${U6.default.instancePath}="", ${U6.default.parentData}, ${U6.default.parentDataProperty}, ${U6.default.rootData}=${U6.default.data}${A.dynamicRef?L9._`, ${U6.default.dynamicAnchors}={}`:L9.nil}}={}`
    }

    function tf3(A, Q) {
        A.if(U6.default.valCxt, () => {
            if (A.var(U6.default.instancePath, L9._`${U6.default.valCxt}.${U6.default.instancePath}`), A.var(U6.default.parentData, L9._`${U6.default.valCxt}.${U6.default.parentData}`), A.var(U6.default.parentDataProperty, L9._`${U6.default.valCxt}.${U6.default.parentDataProperty}`), A.var(U6.default.rootData, L9._`${U6.default.valCxt}.${U6.default.rootData}`), Q.dynamicRef) A.var(U6.default.dynamicAnchors, L9._`${U6.default.valCxt}.${U6.default.dynamicAnchors}`)
        }, () => {
            if (A.var(U6.default.instancePath, L9._`""`), A.var(U6.default.parentData, L9._`undefined`), A.var(U6.default.parentDataProperty, L9._`undefined`), A.var(U6.default.rootData, U6.default.data), Q.dynamicRef) A.var(U6.default.dynamicAnchors, L9._`{}`)
        })
    }

    function ef3(A) {
        let {
            schema: Q,
            opts: B,
            gen: G
        } = A;
        kiB(A, () => {
            if (B.$comment && Q.$comment) uiB(A);
            if (Zh3(A), G.let(U6.default.vErrors, null), G.let(U6.default.errors, 0), B.unevaluated) Ah3(A);
            giB(A), Xh3(A)
        });
        return
    }

    function Ah3(A) {
        let {
            gen: Q,
            validateName: B
        } = A;
        A.evaluated = Q.const("evaluated", L9._`${B}.evaluated`), Q.if(L9._`${A.evaluated}.dynamicProps`, () => Q.assign(L9._`${A.evaluated}.props`, L9._`undefined`)), Q.if(L9._`${A.evaluated}.dynamicItems`, () => Q.assign(L9._`${A.evaluated}.items`, L9._`undefined`))
    }

    function SiB(A, Q) {
        let B = typeof A == "object" && A[Q.schemaId];
        return B && (Q.code.source || Q.code.process) ? L9._`/*# sourceURL=${B} */` : L9.nil
    }

    function Qh3(A, Q) {
        if (fiB(A)) {
            if (hiB(A), biB(A)) {
                Bh3(A, Q);
                return
            }
        }(0, viB.boolOrEmptySchema)(A, Q)
    }

    function biB({
        schema: A,
        self: Q
    }) {
        if (typeof A == "boolean") return !A;
        for (let B in A)
            if (Q.RULES.all[B]) return !0;
        return !1
    }

    function fiB(A) {
        return typeof A.schema != "boolean"
    }

    function Bh3(A, Q) {
        let {
            schema: B,
            gen: G,
            opts: Z
        } = A;
        if (Z.$comment && B.$comment) uiB(A);
        Yh3(A), Jh3(A);
        let Y = G.const("_errs", U6.default.errors);
        giB(A, Y), G.var(Q, L9._`${Y} === ${U6.default.errors}`)
    }

    function hiB(A) {
        (0, ou.checkUnknownRules)(A), Gh3(A)
    }

    function giB(A, Q) {
        if (A.opts.jtd) return xiB(A, [], !1, Q);
        let B = (0, PiB.getSchemaTypes)(A.schema),
            G = (0, PiB.coerceAndCheckDataType)(A, B);
        xiB(A, B, !G, Q)
    }

    function Gh3(A) {
        let {
            schema: Q,
            errSchemaPath: B,
            opts: G,
            self: Z
        } = A;
        if (Q.$ref && G.ignoreKeywordsWithRef && (0, ou.schemaHasRulesButRef)(Q, Z.RULES)) Z.logger.warn(`$ref: keywords ignored in schema at path "${B}"`)
    }

    function Zh3(A) {
        let {
            schema: Q,
            opts: B
        } = A;
        if (Q.default !== void 0 && B.useDefaults && B.strictSchema)(0, ou.checkStrictMode)(A, "default is ignored in the schema root")
    }

    function Yh3(A) {
        let Q = A.schema[A.opts.schemaId];
        if (Q) A.baseId = (0, of3.resolveUrl)(A.opts.uriResolver, A.baseId, Q)
    }

    function Jh3(A) {
        if (A.schema.$async && !A.schemaEnv.$async) throw Error("async schema in sync schema")
    }

    function uiB({
        gen: A,
        schemaEnv: Q,
        schema: B,
        errSchemaPath: G,
        opts: Z
    }) {
        let Y = B.$comment;
        if (Z.$comment === !0) A.code(L9._`${U6.default.self}.logger.log(${Y})`);
        else if (typeof Z.$comment == "function") {
            let J = L9.str`${G}/$comment`,
                X = A.scopeValue("root", {
                    ref: Q.root
                });
            A.code(L9._`${U6.default.self}.opts.$comment(${Y}, ${J}, ${X}.schema)`)
        }
    }

    function Xh3(A) {
        let {
            gen: Q,
            schemaEnv: B,
            validateName: G,
            ValidationError: Z,
            opts: Y
        } = A;
        if (B.$async) Q.if(L9._`${U6.default.errors} === 0`, () => Q.return(U6.default.data), () => Q.throw(L9._`new ${Z}(${U6.default.vErrors})`));
        else {
            if (Q.assign(L9._`${G}.errors`, U6.default.vErrors), Y.unevaluated) Ih3(A);
            Q.return(L9._`${U6.default.errors} === 0`)
        }
    }

    function Ih3({
        gen: A,
        evaluated: Q,
        props: B,
        items: G
    }) {
        if (B instanceof L9.Name) A.assign(L9._`${Q}.props`, B);
        if (G instanceof L9.Name) A.assign(L9._`${Q}.items`, G)
    }

    function xiB(A, Q, B, G) {
        let {
            gen: Z,
            schema: Y,
            data: J,
            allErrors: X,
            opts: I,
            self: W
        } = A, {
            RULES: K
        } = W;
        if (Y.$ref && (I.ignoreKeywordsWithRef || !(0, ou.schemaHasRulesButRef)(Y, K))) {
            Z.block(() => diB(A, "$ref", K.all.$ref.definition));
            return
        }
        if (!I.jtd) Wh3(A, Q);
        Z.block(() => {
            for (let H of K.rules) V(H);
            V(K.post)
        });

        function V(H) {
            if (!(0, A80.shouldUseGroup)(Y, H)) return;
            if (H.type) {
                if (Z.if((0, B61.checkDataType)(H.type, J, I.strictNumbers)), yiB(A, H), Q.length === 1 && Q[0] === H.type && B) Z.else(), (0, B61.reportTypeError)(A);
                Z.endIf()
            } else yiB(A, H);
            if (!X) Z.if(L9._`${U6.default.errors} === ${G||0}`)
        }
    }

    function yiB(A, Q) {
        let {
            gen: B,
            schema: G,
            opts: {
                useDefaults: Z
            }
        } = A;
        if (Z)(0, af3.assignDefaults)(A, Q.type);
        B.block(() => {
            for (let Y of Q.rules)
                if ((0, A80.shouldUseRule)(G, Y)) diB(A, Y.keyword, Y.definition, Q.type)
        })
    }

    function Wh3(A, Q) {
        if (A.schemaEnv.meta || !A.opts.strictTypes) return;
        if (Kh3(A, Q), !A.opts.allowUnionTypes) Vh3(A, Q);
        Hh3(A, A.dataTypes)
    }

    function Kh3(A, Q) {
        if (!Q.length) return;
        if (!A.dataTypes.length) {
            A.dataTypes = Q;
            return
        }
        Q.forEach((B) => {
            if (!miB(A.dataTypes, B)) Q80(A, `type "${B}" not allowed by context "${A.dataTypes.join(",")}"`)
        }), Fh3(A, Q)
    }

    function Vh3(A, Q) {
        if (Q.length > 1 && !(Q.length === 2 && Q.includes("null"))) Q80(A, "use allowUnionTypes to allow union type keyword")
    }

    function Hh3(A, Q) {
        let B = A.self.RULES.all;
        for (let G in B) {
            let Z = B[G];
            if (typeof Z == "object" && (0, A80.shouldUseRule)(A.schema, Z)) {
                let {
                    type: Y
                } = Z.definition;
                if (Y.length && !Y.some((J) => Dh3(Q, J))) Q80(A, `missing type "${Y.join(",")}" for keyword "${G}"`)
            }
        }
    }

    function Dh3(A, Q) {
        return A.includes(Q) || Q === "number" && A.includes("integer")
    }

    function miB(A, Q) {
        return A.includes(Q) || Q === "integer" && A.includes("number")
    }

    function Fh3(A, Q) {
        let B = [];
        for (let G of A.dataTypes)
            if (miB(Q, G)) B.push(G);
            else if (Q.includes("integer") && G === "number") B.push("integer");
        A.dataTypes = B
    }

    function Q80(A, Q) {
        let B = A.schemaEnv.baseId + A.errSchemaPath;
        Q += ` at "${B}" (strictTypes)`, (0, ou.checkStrictMode)(A, Q, A.opts.strictTypes)
    }
    class B80 {
        constructor(A, Q, B) {
            if ((0, TjA.validateKeywordUsage)(A, Q, B), this.gen = A.gen, this.allErrors = A.allErrors, this.keyword = B, this.data = A.data, this.schema = A.schema[B], this.$data = Q.$data && A.opts.$data && this.schema && this.schema.$data, this.schemaValue = (0, ou.schemaRefOrVal)(A, this.schema, B, this.$data), this.schemaType = Q.schemaType, this.parentSchema = A.schema, this.params = {}, this.it = A, this.def = Q, this.$data) this.schemaCode = A.gen.const("vSchema", piB(this.$data, A));
            else if (this.schemaCode = this.schemaValue, !(0, TjA.validSchemaType)(this.schema, Q.schemaType, Q.allowUndefined)) throw Error(`${B} value must be ${JSON.stringify(Q.schemaType)}`);
            if ("code" in Q ? Q.trackErrors : Q.errors !== !1) this.errsCount = A.gen.const("_errs", U6.default.errors)
        }
        result(A, Q, B) {
            this.failResult((0, L9.not)(A), Q, B)
        }
        failResult(A, Q, B) {
            if (this.gen.if(A), B) B();
            else this.error();
            if (Q) {
                if (this.gen.else(), Q(), this.allErrors) this.gen.endIf()
            } else if (this.allErrors) this.gen.endIf();
            else this.gen.else()
        }
        pass(A, Q) {
            this.failResult((0, L9.not)(A), void 0, Q)
        }
        fail(A) {
            if (A === void 0) {
                if (this.error(), !this.allErrors) this.gen.if(!1);
                return
            }
            if (this.gen.if(A), this.error(), this.allErrors) this.gen.endIf();
            else this.gen.else()
        }
        fail$data(A) {
            if (!this.$data) return this.fail(A);
            let {
                schemaCode: Q
            } = this;
            this.fail(L9._`${Q} !== undefined && (${(0,L9.or)(this.invalid$data(),A)})`)
        }
        error(A, Q, B) {
            if (Q) {
                this.setParams(Q), this._error(A, B), this.setParams({});
                return
            }
            this._error(A, B)
        }
        _error(A, Q) {
            (A ? jjA.reportExtraError : jjA.reportError)(this, this.def.error, Q)
        }
        $dataError() {
            (0, jjA.reportError)(this, this.def.$dataError || jjA.keyword$DataError)
        }
        reset() {
            if (this.errsCount === void 0) throw Error('add "trackErrors" to keyword definition');
            (0, jjA.resetErrorsCount)(this.gen, this.errsCount)
        }
        ok(A) {
            if (!this.allErrors) this.gen.if(A)
        }
        setParams(A, Q) {
            if (Q) Object.assign(this.params, A);
            else this.params = A
        }
        block$data(A, Q, B = L9.nil) {
            this.gen.block(() => {
                this.check$data(A, B), Q()
            })
        }
        check$data(A = L9.nil, Q = L9.nil) {
            if (!this.$data) return;
            let {
                gen: B,
                schemaCode: G,
                schemaType: Z,
                def: Y
            } = this;
            if (B.if((0, L9.or)(L9._`${G} === undefined`, Q)), A !== L9.nil) B.assign(A, !0);
            if (Z.length || Y.validateSchema) {
                if (B.elseIf(this.invalid$data()), this.$dataError(), A !== L9.nil) B.assign(A, !1)
            }
            B.else()
        }
        invalid$data() {
            let {
                gen: A,
                schemaCode: Q,
                schemaType: B,
                def: G,
                it: Z
            } = this;
            return (0, L9.or)(Y(), J());

            function Y() {
                if (B.length) {
                    if (!(Q instanceof L9.Name)) throw Error("ajv implementation error");
                    let X = Array.isArray(B) ? B : [B];
                    return L9._`${(0,B61.checkDataTypes)(X,Q,Z.opts.strictNumbers,B61.DataType.Wrong)}`
                }
                return L9.nil
            }

            function J() {
                if (G.validateSchema) {
                    let X = A.scopeValue("validate$data", {
                        ref: G.validateSchema
                    });
                    return L9._`!${X}(${Q})`
                }
                return L9.nil
            }
        }
        subschema(A, Q) {
            let B = (0, e60.getSubschema)(this.it, A);
            (0, e60.extendSubschemaData)(B, this.it, A), (0, e60.extendSubschemaMode)(B, A);
            let G = {
                ...this.it,
                ...B,
                items: void 0,
                props: void 0
            };
            return Qh3(G, Q), G
        }
        mergeEvaluated(A, Q) {
            let {
                it: B,
                gen: G
            } = this;
            if (!B.opts.unevaluated) return;
            if (B.props !== !0 && A.props !== void 0) B.props = ou.mergeEvaluated.props(G, A.props, B.props, Q);
            if (B.items !== !0 && A.items !== void 0) B.items = ou.mergeEvaluated.items(G, A.items, B.items, Q)
        }
        mergeValidEvaluated(A, Q) {
            let {
                it: B,
                gen: G
            } = this;
            if (B.opts.unevaluated && (B.props !== !0 || B.items !== !0)) return G.if(Q, () => this.mergeEvaluated(A, L9.Name)), !0
        }
    }
    ciB.KeywordCxt = B80;

    function diB(A, Q, B, G) {
        let Z = new B80(A, B, Q);
        if ("code" in B) B.code(Z, G);
        else if (Z.$data && B.validate)(0, TjA.funcKeywordCode)(Z, B);
        else if ("macro" in B)(0, TjA.macroKeywordCode)(Z, B);
        else if (B.compile || B.validate)(0, TjA.funcKeywordCode)(Z, B)
    }
    var Eh3 = /^\/(?:[^~]|~0|~1)*$/,
        zh3 = /^([0-9]+)(#|\/(?:[^~]|~0|~1)*)?$/;

    function piB(A, {
        dataLevel: Q,
        dataNames: B,
        dataPathArr: G
    }) {
        let Z, Y;
        if (A === "") return U6.default.rootData;
        if (A[0] === "/") {
            if (!Eh3.test(A)) throw Error(`Invalid JSON-pointer: ${A}`);
            Z = A, Y = U6.default.rootData
        } else {
            let W = zh3.exec(A);
            if (!W) throw Error(`Invalid JSON-pointer: ${A}`);
            let K = +W[1];
            if (Z = W[2], Z === "#") {
                if (K >= Q) throw Error(I("property/index", K));
                return G[Q - K]
            }
            if (K > Q) throw Error(I("data", K));
            if (Y = B[Q - K], !Z) return Y
        }
        let J = Y,
            X = Z.split("/");
        for (let W of X)
            if (W) Y = L9._`${Y}${(0,L9.getProperty)((0,ou.unescapeJsonPointer)(W))}`, J = L9._`${J} && ${Y}`;
        return J;

        function I(W, K) {
            return `Cannot access ${W} ${K} levels up, current level is ${Q}`
        }
    }
    ciB.getData = piB
});
