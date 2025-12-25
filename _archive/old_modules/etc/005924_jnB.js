var jnB = U((su) => {
    Object.defineProperty(su, "__esModule", {
        value: !0
    });
    su.CodeGen = su.Name = su.nil = su.stringify = su.str = su._ = su.KeywordCxt = void 0;
    var Kg3 = PjA();
    Object.defineProperty(su, "KeywordCxt", {
        enumerable: !0,
        get: function() {
            return Kg3.KeywordCxt
        }
    });
    var vIA = P3();
    Object.defineProperty(su, "_", {
        enumerable: !0,
        get: function() {
            return vIA._
        }
    });
    Object.defineProperty(su, "str", {
        enumerable: !0,
        get: function() {
            return vIA.str
        }
    });
    Object.defineProperty(su, "stringify", {
        enumerable: !0,
        get: function() {
            return vIA.stringify
        }
    });
    Object.defineProperty(su, "nil", {
        enumerable: !0,
        get: function() {
            return vIA.nil
        }
    });
    Object.defineProperty(su, "Name", {
        enumerable: !0,
        get: function() {
            return vIA.Name
        }
    });
    Object.defineProperty(su, "CodeGen", {
        enumerable: !0,
        get: function() {
            return vIA.CodeGen
        }
    });
    var Vg3 = G61(),
        MnB = SjA(),
        Hg3 = c60(),
        vjA = Y61(),
        Dg3 = P3(),
        kjA = _jA(),
        W61 = RjA(),
        H80 = C7(),
        qnB = AnB(),
        Fg3 = wnB(),
        RnB = (A, Q) => new RegExp(A, Q);
    RnB.code = "new RegExp";
    var Eg3 = ["removeAdditional", "useDefaults", "coerceTypes"],
        zg3 = new Set(["validate", "serialize", "parse", "wrapper", "root", "schema", "keyword", "pattern", "formats", "validate$data", "func", "obj", "Error"]),
        Cg3 = {
            errorDataPath: "",
            format: "`validateFormats: false` can be used instead.",
            nullable: '"nullable" keyword is supported by default.',
            jsonPointers: "Deprecated jsPropertySyntax can be used instead.",
            extendRefs: "Deprecated ignoreKeywordsWithRef can be used instead.",
            missingRefs: "Pass empty schema with $id that should be ignored to ajv.addSchema.",
            processCode: "Use option `code: {process: (code, schemaEnv: object) => string}`",
            sourceCode: "Use option `code: {source: true}`",
            strictDefaults: "It is default now, see option `strict`.",
            strictKeywords: "It is default now, see option `strict`.",
            uniqueItems: '"uniqueItems" keyword is always validated.',
            unknownFormats: "Disable strict mode or pass `true` to `ajv.addFormat` (or `formats` option).",
            cache: "Map is used as cache, schema object as key.",
            serialize: "Map is used as cache, schema object as key.",
            ajvErrors: "It is default now."
        },
        $g3 = {
            ignoreKeywordsWithRef: "",
            jsPropertySyntax: "",
            unicode: '"minLength"/"maxLength" account for unicode characters by default.'
        },
        NnB = 200;

    function Ug3(A) {
        var Q, B, G, Z, Y, J, X, I, W, K, V, H, D, F, E, z, $, L, N, M, R, j, P, b, S;
        let u = A.strict,
            g = (Q = A.code) === null || Q === void 0 ? void 0 : Q.optimize,
            s = g === !0 || g === void 0 ? 1 : g || 0,
            c = (G = (B = A.code) === null || B === void 0 ? void 0 : B.regExp) !== null && G !== void 0 ? G : RnB,
            v = (Z = A.uriResolver) !== null && Z !== void 0 ? Z : Fg3.default;
        return {
            strictSchema: (J = (Y = A.strictSchema) !== null && Y !== void 0 ? Y : u) !== null && J !== void 0 ? J : !0,
            strictNumbers: (I = (X = A.strictNumbers) !== null && X !== void 0 ? X : u) !== null && I !== void 0 ? I : !0,
            strictTypes: (K = (W = A.strictTypes) !== null && W !== void 0 ? W : u) !== null && K !== void 0 ? K : "log",
            strictTuples: (H = (V = A.strictTuples) !== null && V !== void 0 ? V : u) !== null && H !== void 0 ? H : "log",
            strictRequired: (F = (D = A.strictRequired) !== null && D !== void 0 ? D : u) !== null && F !== void 0 ? F : !1,
            code: A.code ? {
                ...A.code,
                optimize: s,
                regExp: c
            } : {
                optimize: s,
                regExp: c
            },
            loopRequired: (E = A.loopRequired) !== null && E !== void 0 ? E : NnB,
            loopEnum: (z = A.loopEnum) !== null && z !== void 0 ? z : NnB,
            meta: ($ = A.meta) !== null && $ !== void 0 ? $ : !0,
            messages: (L = A.messages) !== null && L !== void 0 ? L : !0,
            inlineRefs: (N = A.inlineRefs) !== null && N !== void 0 ? N : !0,
            schemaId: (M = A.schemaId) !== null && M !== void 0 ? M : "$id",
            addUsedSchema: (R = A.addUsedSchema) !== null && R !== void 0 ? R : !0,
            validateSchema: (j = A.validateSchema) !== null && j !== void 0 ? j : !0,
            validateFormats: (P = A.validateFormats) !== null && P !== void 0 ? P : !0,
            unicodeRegExp: (b = A.unicodeRegExp) !== null && b !== void 0 ? b : !0,
            int32range: (S = A.int32range) !== null && S !== void 0 ? S : !0,
            uriResolver: v
        }
    }
    class K61 {
        constructor(A = {}) {
            this.schemas = {}, this.refs = {}, this.formats = {}, this._compilations = new Set, this._loading = {}, this._cache = new Map, A = this.opts = {
                ...A,
                ...Ug3(A)
            };
            let {
                es5: Q,
                lines: B
            } = this.opts.code;
            this.scope = new Dg3.ValueScope({
                scope: {},
                prefixes: zg3,
                es5: Q,
                lines: B
            }), this.logger = Mg3(A.logger);
            let G = A.validateFormats;
            if (A.validateFormats = !1, this.RULES = (0, Hg3.getRules)(), LnB.call(this, Cg3, A, "NOT SUPPORTED"), LnB.call(this, $g3, A, "DEPRECATED", "warn"), this._metaOpts = Lg3.call(this), A.formats) qg3.call(this);
            if (this._addVocabularies(), this._addDefaultMetaSchema(), A.keywords) Ng3.call(this, A.keywords);
            if (typeof A.meta == "object") this.addMetaSchema(A.meta);
            wg3.call(this), A.validateFormats = G
        }
        _addVocabularies() {
            this.addKeyword("$async")
        }
        _addDefaultMetaSchema() {
            let {
                $data: A,
                meta: Q,
                schemaId: B
            } = this.opts, G = qnB;
            if (B === "id") G = {
                ...qnB
            }, G.id = G.$id, delete G.$id;
            if (Q && A) this.addMetaSchema(G, G[B], !1)
        }
        defaultMeta() {
            let {
                meta: A,
                schemaId: Q
            } = this.opts;
            return this.opts.defaultMeta = typeof A == "object" ? A[Q] || A : void 0
        }
        validate(A, Q) {
            let B;
            if (typeof A == "string") {
                if (B = this.getSchema(A), !B) throw Error(`no schema with key or ref "${A}"`)
            } else B = this.compile(A);
            let G = B(Q);
            if (!("$async" in B)) this.errors = B.errors;
            return G
        }
        compile(A, Q) {
            let B = this._addSchema(A, Q);
            return B.validate || this._compileSchemaEnv(B)
        }
        compileAsync(A, Q) {
            if (typeof this.opts.loadSchema != "function") throw Error("options.loadSchema should be a function");
            let {
                loadSchema: B
            } = this.opts;
            return G.call(this, A, Q);
            async function G(W, K) {
                await Z.call(this, W.$schema);
                let V = this._addSchema(W, K);
                return V.validate || Y.call(this, V)
            }
            async function Z(W) {
                if (W && !this.getSchema(W)) await G.call(this, {
                    $ref: W
                }, !0)
            }
            async function Y(W) {
                try {
                    return this._compileSchemaEnv(W)
                } catch (K) {
                    if (!(K instanceof MnB.default)) throw K;
                    return J.call(this, K), await X.call(this, K.missingSchema), Y.call(this, W)
                }
            }

            function J({
                missingSchema: W,
                missingRef: K
            }) {
                if (this.refs[W]) throw Error(`AnySchema ${W} is loaded but ${K} cannot be resolved`)
            }
            async function X(W) {
                let K = await I.call(this, W);
                if (!this.refs[W]) await Z.call(this, K.$schema);
                if (!this.refs[W]) this.addSchema(K, W, Q)
            }
            async function I(W) {
                let K = this._loading[W];
                if (K) return K;
                try {
                    return await (this._loading[W] = B(W))
                } finally {
                    delete this._loading[W]
                }
            }
        }
        addSchema(A, Q, B, G = this.opts.validateSchema) {
            if (Array.isArray(A)) {
                for (let Y of A) this.addSchema(Y, void 0, B, G);
                return this
            }
            let Z;
            if (typeof A === "object") {
                let {
                    schemaId: Y
                } = this.opts;
                if (Z = A[Y], Z !== void 0 && typeof Z != "string") throw Error(`schema ${Y} must be string`)
            }
            return Q = (0, kjA.normalizeId)(Q || Z), this._checkUnique(Q), this.schemas[Q] = this._addSchema(A, B, Q, G, !0), this
        }
        addMetaSchema(A, Q, B = this.opts.validateSchema) {
            return this.addSchema(A, Q, !0, B), this
        }
        validateSchema(A, Q) {
            if (typeof A == "boolean") return !0;
            let B;
            if (B = A.$schema, B !== void 0 && typeof B != "string") throw Error("$schema must be a string");
            if (B = B || this.opts.defaultMeta || this.defaultMeta(), !B) return this.logger.warn("meta-schema not available"), this.errors = null, !0;
            let G = this.validate(B, A);
            if (!G && Q) {
                let Z = "schema is invalid: " + this.errorsText();
                if (this.opts.validateSchema === "log") this.logger.error(Z);
                else throw Error(Z)
            }
            return G
        }
        getSchema(A) {
            let Q;
            while (typeof(Q = OnB.call(this, A)) == "string") A = Q;
            if (Q === void 0) {
                let {
                    schemaId: B
                } = this.opts, G = new vjA.SchemaEnv({
                    schema: {},
                    schemaId: B
                });
                if (Q = vjA.resolveSchema.call(this, G, A), !Q) return;
                this.refs[A] = Q
            }
            return Q.validate || this._compileSchemaEnv(Q)
        }
        removeSchema(A) {
            if (A instanceof RegExp) return this._removeAllSchemas(this.schemas, A), this._removeAllSchemas(this.refs, A), this;
            switch (typeof A) {
                case "undefined":
                    return this._removeAllSchemas(this.schemas), this._removeAllSchemas(this.refs), this._cache.clear(), this;
                case "string": {
                    let Q = OnB.call(this, A);
                    if (typeof Q == "object") this._cache.delete(Q.schema);
                    return delete this.schemas[A], delete this.refs[A], this
                }
                case "object": {
                    let Q = A;
                    this._cache.delete(Q);
                    let B = A[this.opts.schemaId];
                    if (B) B = (0, kjA.normalizeId)(B), delete this.schemas[B], delete this.refs[B];
                    return this
                }
                default:
                    throw Error("ajv.removeSchema: invalid parameter")
            }
        }
        addVocabulary(A) {
            for (let Q of A) this.addKeyword(Q);
            return this
        }
        addKeyword(A, Q) {
            let B;
            if (typeof A == "string") {
                if (B = A, typeof Q == "object") this.logger.warn("these parameters are deprecated, see docs for addKeyword"), Q.keyword = B
            } else if (typeof A == "object" && Q === void 0) {
                if (Q = A, B = Q.keyword, Array.isArray(B) && !B.length) throw Error("addKeywords: keyword must be string or non-empty array")
            } else throw Error("invalid addKeywords parameters");
            if (_g3.call(this, B, Q), !Q) return (0, H80.eachItem)(B, (Z) => V80.call(this, Z)), this;
            Tg3.call(this, Q);
            let G = {
                ...Q,
                type: (0, W61.getJSONTypes)(Q.type),
                schemaType: (0, W61.getJSONTypes)(Q.schemaType)
            };
            return (0, H80.eachItem)(B, G.type.length === 0 ? (Z) => V80.call(this, Z, G) : (Z) => G.type.forEach((Y) => V80.call(this, Z, G, Y))), this
        }
        getKeyword(A) {
            let Q = this.RULES.all[A];
            return typeof Q == "object" ? Q.definition : !!Q
        }
        removeKeyword(A) {
            let {
                RULES: Q
            } = this;
            delete Q.keywords[A], delete Q.all[A];
            for (let B of Q.rules) {
                let G = B.rules.findIndex((Z) => Z.keyword === A);
                if (G >= 0) B.rules.splice(G, 1)
            }
            return this
        }
        addFormat(A, Q) {
            if (typeof Q == "string") Q = new RegExp(Q);
            return this.formats[A] = Q, this
        }
        errorsText(A = this.errors, {
            separator: Q = ", ",
            dataVar: B = "data"
        } = {}) {
            if (!A || A.length === 0) return "No errors";
            return A.map((G) => `${B}${G.instancePath} ${G.message}`).reduce((G, Z) => G + Q + Z)
        }
        $dataMetaSchema(A, Q) {
            let B = this.RULES.all;
            A = JSON.parse(JSON.stringify(A));
            for (let G of Q) {
                let Z = G.split("/").slice(1),
                    Y = A;
                for (let J of Z) Y = Y[J];
                for (let J in B) {
                    let X = B[J];
                    if (typeof X != "object") continue;
                    let {
                        $data: I
                    } = X.definition, W = Y[J];
                    if (I && W) Y[J] = _nB(W)
                }
            }
            return A
        }
        _removeAllSchemas(A, Q) {
            for (let B in A) {
                let G = A[B];
                if (!Q || Q.test(B)) {
                    if (typeof G == "string") delete A[B];
                    else if (G && !G.meta) this._cache.delete(G.schema), delete A[B]
                }
            }
        }
        _addSchema(A, Q, B, G = this.opts.validateSchema, Z = this.opts.addUsedSchema) {
            let Y, {
                schemaId: J
            } = this.opts;
            if (typeof A == "object") Y = A[J];
            else if (this.opts.jtd) throw Error("schema must be object");
            else if (typeof A != "boolean") throw Error("schema must be object or boolean");
            let X = this._cache.get(A);
            if (X !== void 0) return X;
            B = (0, kjA.normalizeId)(Y || B);
            let I = kjA.getSchemaRefs.call(this, A, B);
            if (X = new vjA.SchemaEnv({
                    schema: A,
                    schemaId: J,
                    meta: Q,
                    baseId: B,
                    localRefs: I
                }), this._cache.set(X.schema, X), Z && !B.startsWith("#")) {
                if (B) this._checkUnique(B);
                this.refs[B] = X
            }
            if (G) this.validateSchema(A, !0);
            return X
        }
        _checkUnique(A) {
            if (this.schemas[A] || this.refs[A]) throw Error(`schema with key or id "${A}" already exists`)
        }
        _compileSchemaEnv(A) {
            if (A.meta) this._compileMetaSchema(A);
            else vjA.compileSchema.call(this, A);
            if (!A.validate) throw Error("ajv implementation error");
            return A.validate
        }
        _compileMetaSchema(A) {
            let Q = this.opts;
            this.opts = this._metaOpts;
            try {
                vjA.compileSchema.call(this, A)
            } finally {
                this.opts = Q
            }
        }
    }
    K61.ValidationError = Vg3.default;
    K61.MissingRefError = MnB.default;
    su.default = K61;

    function LnB(A, Q, B, G = "error") {
        for (let Z in A) {
            let Y = Z;
            if (Y in Q) this.logger[G](`${B}: option ${Z}. ${A[Y]}`)
        }
    }

    function OnB(A) {
        return A = (0, kjA.normalizeId)(A), this.schemas[A] || this.refs[A]
    }

    function wg3() {
        let A = this.opts.schemas;
        if (!A) return;
        if (Array.isArray(A)) this.addSchema(A);
        else
            for (let Q in A) this.addSchema(A[Q], Q)
    }

    function qg3() {
        for (let A in this.opts.formats) {
            let Q = this.opts.formats[A];
            if (Q) this.addFormat(A, Q)
        }
    }

    function Ng3(A) {
        if (Array.isArray(A)) {
            this.addVocabulary(A);
            return
        }
        this.logger.warn("keywords option as map is deprecated, pass array");
        for (let Q in A) {
            let B = A[Q];
            if (!B.keyword) B.keyword = Q;
            this.addKeyword(B)
        }
    }

    function Lg3() {
        let A = {
            ...this.opts
        };
        for (let Q of Eg3) delete A[Q];
        return A
    }
    var Og3 = {
        log() {},
        warn() {},
        error() {}
    };

    function Mg3(A) {
        if (A === !1) return Og3;
        if (A === void 0) return console;
        if (A.log && A.warn && A.error) return A;
        throw Error("logger must implement log, warn and error methods")
    }
    var Rg3 = /^[a-z_$][a-z0-9_$:-]*$/i;

    function _g3(A, Q) {
        let {
            RULES: B
        } = this;
        if ((0, H80.eachItem)(A, (G) => {
                if (B.keywords[G]) throw Error(`Keyword ${G} is already defined`);
                if (!Rg3.test(G)) throw Error(`Keyword ${G} has invalid name`)
            }), !Q) return;
        if (Q.$data && !(("code" in Q) || ("validate" in Q))) throw Error('$data keyword must have "code" or "validate" function')
    }

    function V80(A, Q, B) {
        var G;
        let Z = Q === null || Q === void 0 ? void 0 : Q.post;
        if (B && Z) throw Error('keyword with "post" flag cannot have "type"');
        let {
            RULES: Y
        } = this, J = Z ? Y.post : Y.rules.find(({
            type: I
        }) => I === B);
        if (!J) J = {
            type: B,
            rules: []
        }, Y.rules.push(J);
        if (Y.keywords[A] = !0, !Q) return;
        let X = {
            keyword: A,
            definition: {
                ...Q,
                type: (0, W61.getJSONTypes)(Q.type),
                schemaType: (0, W61.getJSONTypes)(Q.schemaType)
            }
        };
        if (Q.before) jg3.call(this, J, X, Q.before);
        else J.rules.push(X);
        Y.all[A] = X, (G = Q.implements) === null || G === void 0 || G.forEach((I) => this.addKeyword(I))
    }

    function jg3(A, Q, B) {
        let G = A.rules.findIndex((Z) => Z.keyword === B);
        if (G >= 0) A.rules.splice(G, 0, Q);
        else A.rules.push(Q), this.logger.warn(`rule ${B} is not defined`)
    }

    function Tg3(A) {
        let {
            metaSchema: Q
        } = A;
        if (Q === void 0) return;
        if (A.$data && this.opts.$data) Q = _nB(Q);
        A.validateSchema = this.compile(Q, !0)
    }
    var Pg3 = {
        $ref: "https://raw.githubusercontent.com/ajv-validator/ajv/master/lib/refs/data.json#"
    };

    function _nB(A) {
        return {
            anyOf: [A, Pg3]
        }
    }
});
