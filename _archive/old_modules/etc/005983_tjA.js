var tjA = U((UsB) => {
    Object.defineProperty(UsB, "__esModule", {
        value: !0
    });
    UsB.getData = UsB.KeywordCxt = UsB.validateFunctionCode = void 0;
    var WsB = LrB(),
        YsB = ajA(),
        t80 = p80(),
        h61 = ajA(),
        ol3 = hrB(),
        sjA = nrB(),
        s80 = srB(),
        O9 = m8(),
        w6 = eu(),
        rl3 = ojA(),
        Am = $7(),
        rjA = njA();

    function sl3(A) {
        if (HsB(A)) {
            if (DsB(A), VsB(A)) {
                Ai3(A);
                return
            }
        }
        KsB(A, () => (0, WsB.topBoolOrEmptySchema)(A))
    }
    UsB.validateFunctionCode = sl3;

    function KsB({
        gen: A,
        validateName: Q,
        schema: B,
        schemaEnv: G,
        opts: Z
    }, Y) {
        if (Z.code.es5) A.func(Q, O9._`${w6.default.data}, ${w6.default.valCxt}`, G.$async, () => {
            A.code(O9._`"use strict"; ${JsB(B,Z)}`), el3(A, Z), A.code(Y)
        });
        else A.func(Q, O9._`${w6.default.data}, ${tl3(Z)}`, G.$async, () => A.code(JsB(B, Z)).code(Y))
    }

    function tl3(A) {
        return O9._`{${w6.default.instancePath}="", ${w6.default.parentData}, ${w6.default.parentDataProperty}, ${w6.default.rootData}=${w6.default.data}${A.dynamicRef?O9._`, ${w6.default.dynamicAnchors}={}`:O9.nil}}={}`
    }

    function el3(A, Q) {
        A.if(w6.default.valCxt, () => {
            if (A.var(w6.default.instancePath, O9._`${w6.default.valCxt}.${w6.default.instancePath}`), A.var(w6.default.parentData, O9._`${w6.default.valCxt}.${w6.default.parentData}`), A.var(w6.default.parentDataProperty, O9._`${w6.default.valCxt}.${w6.default.parentDataProperty}`), A.var(w6.default.rootData, O9._`${w6.default.valCxt}.${w6.default.rootData}`), Q.dynamicRef) A.var(w6.default.dynamicAnchors, O9._`${w6.default.valCxt}.${w6.default.dynamicAnchors}`)
        }, () => {
            if (A.var(w6.default.instancePath, O9._`""`), A.var(w6.default.parentData, O9._`undefined`), A.var(w6.default.parentDataProperty, O9._`undefined`), A.var(w6.default.rootData, w6.default.data), Q.dynamicRef) A.var(w6.default.dynamicAnchors, O9._`{}`)
        })
    }

    function Ai3(A) {
        let {
            schema: Q,
            opts: B,
            gen: G
        } = A;
        KsB(A, () => {
            if (B.$comment && Q.$comment) EsB(A);
            if (Yi3(A), G.let(w6.default.vErrors, null), G.let(w6.default.errors, 0), B.unevaluated) Qi3(A);
            FsB(A), Ii3(A)
        });
        return
    }

    function Qi3(A) {
        let {
            gen: Q,
            validateName: B
        } = A;
        A.evaluated = Q.const("evaluated", O9._`${B}.evaluated`), Q.if(O9._`${A.evaluated}.dynamicProps`, () => Q.assign(O9._`${A.evaluated}.props`, O9._`undefined`)), Q.if(O9._`${A.evaluated}.dynamicItems`, () => Q.assign(O9._`${A.evaluated}.items`, O9._`undefined`))
    }

    function JsB(A, Q) {
        let B = typeof A == "object" && A[Q.schemaId];
        return B && (Q.code.source || Q.code.process) ? O9._`/*# sourceURL=${B} */` : O9.nil
    }

    function Bi3(A, Q) {
        if (HsB(A)) {
            if (DsB(A), VsB(A)) {
                Gi3(A, Q);
                return
            }
        }(0, WsB.boolOrEmptySchema)(A, Q)
    }

    function VsB({
        schema: A,
        self: Q
    }) {
        if (typeof A == "boolean") return !A;
        for (let B in A)
            if (Q.RULES.all[B]) return !0;
        return !1
    }

    function HsB(A) {
        return typeof A.schema != "boolean"
    }

    function Gi3(A, Q) {
        let {
            schema: B,
            gen: G,
            opts: Z
        } = A;
        if (Z.$comment && B.$comment) EsB(A);
        Ji3(A), Xi3(A);
        let Y = G.const("_errs", w6.default.errors);
        FsB(A, Y), G.var(Q, O9._`${Y} === ${w6.default.errors}`)
    }

    function DsB(A) {
        (0, Am.checkUnknownRules)(A), Zi3(A)
    }

    function FsB(A, Q) {
        if (A.opts.jtd) return XsB(A, [], !1, Q);
        let B = (0, YsB.getSchemaTypes)(A.schema),
            G = (0, YsB.coerceAndCheckDataType)(A, B);
        XsB(A, B, !G, Q)
    }

    function Zi3(A) {
        let {
            schema: Q,
            errSchemaPath: B,
            opts: G,
            self: Z
        } = A;
        if (Q.$ref && G.ignoreKeywordsWithRef && (0, Am.schemaHasRulesButRef)(Q, Z.RULES)) Z.logger.warn(`$ref: keywords ignored in schema at path "${B}"`)
    }

    function Yi3(A) {
        let {
            schema: Q,
            opts: B
        } = A;
        if (Q.default !== void 0 && B.useDefaults && B.strictSchema)(0, Am.checkStrictMode)(A, "default is ignored in the schema root")
    }

    function Ji3(A) {
        let Q = A.schema[A.opts.schemaId];
        if (Q) A.baseId = (0, rl3.resolveUrl)(A.opts.uriResolver, A.baseId, Q)
    }

    function Xi3(A) {
        if (A.schema.$async && !A.schemaEnv.$async) throw Error("async schema in sync schema")
    }

    function EsB({
        gen: A,
        schemaEnv: Q,
        schema: B,
        errSchemaPath: G,
        opts: Z
    }) {
        let Y = B.$comment;
        if (Z.$comment === !0) A.code(O9._`${w6.default.self}.logger.log(${Y})`);
        else if (typeof Z.$comment == "function") {
            let J = O9.str`${G}/$comment`,
                X = A.scopeValue("root", {
                    ref: Q.root
                });
            A.code(O9._`${w6.default.self}.opts.$comment(${Y}, ${J}, ${X}.schema)`)
        }
    }

    function Ii3(A) {
        let {
            gen: Q,
            schemaEnv: B,
            validateName: G,
            ValidationError: Z,
            opts: Y
        } = A;
        if (B.$async) Q.if(O9._`${w6.default.errors} === 0`, () => Q.return(w6.default.data), () => Q.throw(O9._`new ${Z}(${w6.default.vErrors})`));
        else {
            if (Q.assign(O9._`${G}.errors`, w6.default.vErrors), Y.unevaluated) Wi3(A);
            Q.return(O9._`${w6.default.errors} === 0`)
        }
    }

    function Wi3({
        gen: A,
        evaluated: Q,
        props: B,
        items: G
    }) {
        if (B instanceof O9.Name) A.assign(O9._`${Q}.props`, B);
        if (G instanceof O9.Name) A.assign(O9._`${Q}.items`, G)
    }

    function XsB(A, Q, B, G) {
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
        if (Y.$ref && (I.ignoreKeywordsWithRef || !(0, Am.schemaHasRulesButRef)(Y, K))) {
            Z.block(() => CsB(A, "$ref", K.all.$ref.definition));
            return
        }
        if (!I.jtd) Ki3(A, Q);
        Z.block(() => {
            for (let H of K.rules) V(H);
            V(K.post)
        });

        function V(H) {
            if (!(0, t80.shouldUseGroup)(Y, H)) return;
            if (H.type) {
                if (Z.if((0, h61.checkDataType)(H.type, J, I.strictNumbers)), IsB(A, H), Q.length === 1 && Q[0] === H.type && B) Z.else(), (0, h61.reportTypeError)(A);
                Z.endIf()
            } else IsB(A, H);
            if (!X) Z.if(O9._`${w6.default.errors} === ${G||0}`)
        }
    }

    function IsB(A, Q) {
        let {
            gen: B,
            schema: G,
            opts: {
                useDefaults: Z
            }
        } = A;
        if (Z)(0, ol3.assignDefaults)(A, Q.type);
        B.block(() => {
            for (let Y of Q.rules)
                if ((0, t80.shouldUseRule)(G, Y)) CsB(A, Y.keyword, Y.definition, Q.type)
        })
    }

    function Ki3(A, Q) {
        if (A.schemaEnv.meta || !A.opts.strictTypes) return;
        if (Vi3(A, Q), !A.opts.allowUnionTypes) Hi3(A, Q);
        Di3(A, A.dataTypes)
    }

    function Vi3(A, Q) {
        if (!Q.length) return;
        if (!A.dataTypes.length) {
            A.dataTypes = Q;
            return
        }
        Q.forEach((B) => {
            if (!zsB(A.dataTypes, B)) e80(A, `type "${B}" not allowed by context "${A.dataTypes.join(",")}"`)
        }), Ei3(A, Q)
    }

    function Hi3(A, Q) {
        if (Q.length > 1 && !(Q.length === 2 && Q.includes("null"))) e80(A, "use allowUnionTypes to allow union type keyword")
    }

    function Di3(A, Q) {
        let B = A.self.RULES.all;
        for (let G in B) {
            let Z = B[G];
            if (typeof Z == "object" && (0, t80.shouldUseRule)(A.schema, Z)) {
                let {
                    type: Y
                } = Z.definition;
                if (Y.length && !Y.some((J) => Fi3(Q, J))) e80(A, `missing type "${Y.join(",")}" for keyword "${G}"`)
            }
        }
    }

    function Fi3(A, Q) {
        return A.includes(Q) || Q === "number" && A.includes("integer")
    }

    function zsB(A, Q) {
        return A.includes(Q) || Q === "integer" && A.includes("number")
    }

    function Ei3(A, Q) {
        let B = [];
        for (let G of A.dataTypes)
            if (zsB(Q, G)) B.push(G);
            else if (Q.includes("integer") && G === "number") B.push("integer");
        A.dataTypes = B
    }

    function e80(A, Q) {
        let B = A.schemaEnv.baseId + A.errSchemaPath;
        Q += ` at "${B}" (strictTypes)`, (0, Am.checkStrictMode)(A, Q, A.opts.strictTypes)
    }
    class A30 {
        constructor(A, Q, B) {
            if ((0, sjA.validateKeywordUsage)(A, Q, B), this.gen = A.gen, this.allErrors = A.allErrors, this.keyword = B, this.data = A.data, this.schema = A.schema[B], this.$data = Q.$data && A.opts.$data && this.schema && this.schema.$data, this.schemaValue = (0, Am.schemaRefOrVal)(A, this.schema, B, this.$data), this.schemaType = Q.schemaType, this.parentSchema = A.schema, this.params = {}, this.it = A, this.def = Q, this.$data) this.schemaCode = A.gen.const("vSchema", $sB(this.$data, A));
            else if (this.schemaCode = this.schemaValue, !(0, sjA.validSchemaType)(this.schema, Q.schemaType, Q.allowUndefined)) throw Error(`${B} value must be ${JSON.stringify(Q.schemaType)}`);
            if ("code" in Q ? Q.trackErrors : Q.errors !== !1) this.errsCount = A.gen.const("_errs", w6.default.errors)
        }
        result(A, Q, B) {
            this.failResult((0, O9.not)(A), Q, B)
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
            this.failResult((0, O9.not)(A), void 0, Q)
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
            this.fail(O9._`${Q} !== undefined && (${(0,O9.or)(this.invalid$data(),A)})`)
        }
        error(A, Q, B) {
            if (Q) {
                this.setParams(Q), this._error(A, B), this.setParams({});
                return
            }
            this._error(A, B)
        }
        _error(A, Q) {
            (A ? rjA.reportExtraError : rjA.reportError)(this, this.def.error, Q)
        }
        $dataError() {
            (0, rjA.reportError)(this, this.def.$dataError || rjA.keyword$DataError)
        }
        reset() {
            if (this.errsCount === void 0) throw Error('add "trackErrors" to keyword definition');
            (0, rjA.resetErrorsCount)(this.gen, this.errsCount)
        }
        ok(A) {
            if (!this.allErrors) this.gen.if(A)
        }
        setParams(A, Q) {
            if (Q) Object.assign(this.params, A);
            else this.params = A
        }
        block$data(A, Q, B = O9.nil) {
            this.gen.block(() => {
                this.check$data(A, B), Q()
            })
        }
        check$data(A = O9.nil, Q = O9.nil) {
            if (!this.$data) return;
            let {
                gen: B,
                schemaCode: G,
                schemaType: Z,
                def: Y
            } = this;
            if (B.if((0, O9.or)(O9._`${G} === undefined`, Q)), A !== O9.nil) B.assign(A, !0);
            if (Z.length || Y.validateSchema) {
                if (B.elseIf(this.invalid$data()), this.$dataError(), A !== O9.nil) B.assign(A, !1)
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
            return (0, O9.or)(Y(), J());

            function Y() {
                if (B.length) {
                    if (!(Q instanceof O9.Name)) throw Error("ajv implementation error");
                    let X = Array.isArray(B) ? B : [B];
                    return O9._`${(0,h61.checkDataTypes)(X,Q,Z.opts.strictNumbers,h61.DataType.Wrong)}`
                }
                return O9.nil
            }

            function J() {
                if (G.validateSchema) {
                    let X = A.scopeValue("validate$data", {
                        ref: G.validateSchema
                    });
                    return O9._`!${X}(${Q})`
                }
                return O9.nil
            }
        }
        subschema(A, Q) {
            let B = (0, s80.getSubschema)(this.it, A);
            (0, s80.extendSubschemaData)(B, this.it, A), (0, s80.extendSubschemaMode)(B, A);
            let G = {
                ...this.it,
                ...B,
                items: void 0,
                props: void 0
            };
            return Bi3(G, Q), G
        }
        mergeEvaluated(A, Q) {
            let {
                it: B,
                gen: G
            } = this;
            if (!B.opts.unevaluated) return;
            if (B.props !== !0 && A.props !== void 0) B.props = Am.mergeEvaluated.props(G, A.props, B.props, Q);
            if (B.items !== !0 && A.items !== void 0) B.items = Am.mergeEvaluated.items(G, A.items, B.items, Q)
        }
        mergeValidEvaluated(A, Q) {
            let {
                it: B,
                gen: G
            } = this;
            if (B.opts.unevaluated && (B.props !== !0 || B.items !== !0)) return G.if(Q, () => this.mergeEvaluated(A, O9.Name)), !0
        }
    }
    UsB.KeywordCxt = A30;

    function CsB(A, Q, B, G) {
        let Z = new A30(A, B, Q);
        if ("code" in B) B.code(Z, G);
        else if (Z.$data && B.validate)(0, sjA.funcKeywordCode)(Z, B);
        else if ("macro" in B)(0, sjA.macroKeywordCode)(Z, B);
        else if (B.compile || B.validate)(0, sjA.funcKeywordCode)(Z, B)
    }
    var zi3 = /^\/(?:[^~]|~0|~1)*$/,
        Ci3 = /^([0-9]+)(#|\/(?:[^~]|~0|~1)*)?$/;

    function $sB(A, {
        dataLevel: Q,
        dataNames: B,
        dataPathArr: G
    }) {
        let Z, Y;
        if (A === "") return w6.default.rootData;
        if (A[0] === "/") {
            if (!zi3.test(A)) throw Error(`Invalid JSON-pointer: ${A}`);
            Z = A, Y = w6.default.rootData
        } else {
            let W = Ci3.exec(A);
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
            if (W) Y = O9._`${Y}${(0,O9.getProperty)((0,Am.unescapeJsonPointer)(W))}`, J = O9._`${J} && ${Y}`;
        return J;

        function I(W, K) {
            return `Cannot access ${W} ${K} levels up, current level is ${Q}`
        }
    }
    UsB.getData = $sB
});
