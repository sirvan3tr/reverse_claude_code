var Yd2 = U((enZ, Zd2) => {
    var sm2 = ju2(),
        Q4A = hI1(),
        kn5 = Pu2(),
        tm2 = DC0(),
        bn5 = UC0(),
        fn5 = du2(),
        hn5 = km2(),
        em2 = hm2(),
        Ad2 = A4A();
    Zd2.exports = SI;
    SI.prototype.validate = un5;
    SI.prototype.compile = mn5;
    SI.prototype.addSchema = dn5;
    SI.prototype.addMetaSchema = pn5;
    SI.prototype.validateSchema = cn5;
    SI.prototype.getSchema = in5;
    SI.prototype.removeSchema = an5;
    SI.prototype.addFormat = Ba5;
    SI.prototype.errorsText = Qa5;
    SI.prototype._addSchema = on5;
    SI.prototype._compile = rn5;
    SI.prototype.compileAsync = mm2();
    var nI1 = am2();
    SI.prototype.addKeyword = nI1.add;
    SI.prototype.getKeyword = nI1.get;
    SI.prototype.removeKeyword = nI1.remove;
    SI.prototype.validateKeyword = nI1.validate;
    var Qd2 = gI1();
    SI.ValidationError = Qd2.Validation;
    SI.MissingRefError = Qd2.MissingRef;
    SI.$dataMetaSchema = em2;
    var iI1 = "http://json-schema.org/draft-07/schema",
        rm2 = ["removeAdditional", "useDefaults", "coerceTypes", "strictDefaults"],
        gn5 = ["/properties"];

    function SI(A) {
        if (!(this instanceof SI)) return new SI(A);
        if (A = this._opts = Ad2.copy(A) || {}, Ia5(this), this._schemas = {}, this._refs = {}, this._fragments = {}, this._formats = fn5(A.format), this._cache = A.cache || new kn5, this._loadingSchemas = {}, this._compilations = [], this.RULES = hn5(), this._getId = sn5(A), A.loopRequired = A.loopRequired || 1 / 0, A.errorDataPath == "property") A._errorDataPathProperty = !0;
        if (A.serialize === void 0) A.serialize = bn5;
        if (this._metaOpts = Xa5(this), A.formats) Ya5(this);
        if (A.keywords) Ja5(this);
        if (Ga5(this), typeof A.meta == "object") this.addMetaSchema(A.meta);
        if (A.nullable) this.addKeyword("nullable", {
            metaSchema: {
                type: "boolean"
            }
        });
        Za5(this)
    }

    function un5(A, Q) {
        var B;
        if (typeof A == "string") {
            if (B = this.getSchema(A), !B) throw Error('no schema with key or ref "' + A + '"')
        } else {
            var G = this._addSchema(A);
            B = G.validate || this._compile(G)
        }
        var Z = B(Q);
        if (B.$async !== !0) this.errors = B.errors;
        return Z
    }

    function mn5(A, Q) {
        var B = this._addSchema(A, void 0, Q);
        return B.validate || this._compile(B)
    }

    function dn5(A, Q, B, G) {
        if (Array.isArray(A)) {
            for (var Z = 0; Z < A.length; Z++) this.addSchema(A[Z], void 0, B, G);
            return this
        }
        var Y = this._getId(A);
        if (Y !== void 0 && typeof Y != "string") throw Error("schema id must be string");
        return Q = Q4A.normalizeId(Q || Y), Gd2(this, Q), this._schemas[Q] = this._addSchema(A, B, G, !0), this
    }

    function pn5(A, Q, B) {
        return this.addSchema(A, Q, B, !0), this
    }

    function cn5(A, Q) {
        var B = A.$schema;
        if (B !== void 0 && typeof B != "string") throw Error("$schema must be a string");
        if (B = B || this._opts.defaultMeta || ln5(this), !B) return this.logger.warn("meta-schema not available"), this.errors = null, !0;
        var G = this.validate(B, A);
        if (!G && Q) {
            var Z = "schema is invalid: " + this.errorsText();
            if (this._opts.validateSchema == "log") this.logger.error(Z);
            else throw Error(Z)
        }
        return G
    }

    function ln5(A) {
        var Q = A._opts.meta;
        return A._opts.defaultMeta = typeof Q == "object" ? A._getId(Q) || Q : A.getSchema(iI1) ? iI1 : void 0, A._opts.defaultMeta
    }

    function in5(A) {
        var Q = Bd2(this, A);
        switch (typeof Q) {
            case "object":
                return Q.validate || this._compile(Q);
            case "string":
                return this.getSchema(Q);
            case "undefined":
                return nn5(this, A)
        }
    }

    function nn5(A, Q) {
        var B = Q4A.schema.call(A, {
            schema: {}
        }, Q);
        if (B) {
            var {
                schema: G,
                root: Z,
                baseId: Y
            } = B, J = sm2.call(A, G, Z, void 0, Y);
            return A._fragments[Q] = new tm2({
                ref: Q,
                fragment: !0,
                schema: G,
                root: Z,
                baseId: Y,
                validate: J
            }), J
        }
    }

    function Bd2(A, Q) {
        return Q = Q4A.normalizeId(Q), A._schemas[Q] || A._refs[Q] || A._fragments[Q]
    }

    function an5(A) {
        if (A instanceof RegExp) return lI1(this, this._schemas, A), lI1(this, this._refs, A), this;
        switch (typeof A) {
            case "undefined":
                return lI1(this, this._schemas), lI1(this, this._refs), this._cache.clear(), this;
            case "string":
                var Q = Bd2(this, A);
                if (Q) this._cache.del(Q.cacheKey);
                return delete this._schemas[A], delete this._refs[A], this;
            case "object":
                var B = this._opts.serialize,
                    G = B ? B(A) : A;
                this._cache.del(G);
                var Z = this._getId(A);
                if (Z) Z = Q4A.normalizeId(Z), delete this._schemas[Z], delete this._refs[Z]
        }
        return this
    }

    function lI1(A, Q, B) {
        for (var G in Q) {
            var Z = Q[G];
            if (!Z.meta && (!B || B.test(G))) A._cache.del(Z.cacheKey), delete Q[G]
        }
    }

    function on5(A, Q, B, G) {
        if (typeof A != "object" && typeof A != "boolean") throw Error("schema should be object or boolean");
        var Z = this._opts.serialize,
            Y = Z ? Z(A) : A,
            J = this._cache.get(Y);
        if (J) return J;
        G = G || this._opts.addUsedSchema !== !1;
        var X = Q4A.normalizeId(this._getId(A));
        if (X && G) Gd2(this, X);
        var I = this._opts.validateSchema !== !1 && !Q,
            W;
        if (I && !(W = X && X == Q4A.normalizeId(A.$schema))) this.validateSchema(A, !0);
        var K = Q4A.ids.call(this, A),
            V = new tm2({
                id: X,
                schema: A,
                localRefs: K,
                cacheKey: Y,
                meta: B
            });
        if (X[0] != "#" && G) this._refs[X] = V;
        if (this._cache.put(Y, V), I && W) this.validateSchema(A, !0);
        return V
    }

    function rn5(A, Q) {
        if (A.compiling) {
            if (A.validate = Z, Z.schema = A.schema, Z.errors = null, Z.root = Q ? Q : Z, A.schema.$async === !0) Z.$async = !0;
            return Z
        }
        A.compiling = !0;
        var B;
        if (A.meta) B = this._opts, this._opts = this._metaOpts;
        var G;
        try {
            G = sm2.call(this, A.schema, Q, A.localRefs)
        } catch (Y) {
            throw delete A.validate, Y
        } finally {
            if (A.compiling = !1, A.meta) this._opts = B
        }
        return A.validate = G, A.refs = G.refs, A.refVal = G.refVal, A.root = G.root, G;

        function Z() {
            var Y = A.validate,
                J = Y.apply(this, arguments);
            return Z.errors = Y.errors, J
        }
    }

    function sn5(A) {
        switch (A.schemaId) {
            case "auto":
                return Aa5;
            case "id":
                return tn5;
            default:
                return en5
        }
    }

    function tn5(A) {
        if (A.$id) this.logger.warn("schema $id ignored", A.$id);
        return A.id
    }

    function en5(A) {
        if (A.id) this.logger.warn("schema id ignored", A.id);
        return A.$id
    }

    function Aa5(A) {
        if (A.$id && A.id && A.$id != A.id) throw Error("schema $id is different from id");
        return A.$id || A.id
    }

    function Qa5(A, Q) {
        if (A = A || this.errors, !A) return "No errors";
        Q = Q || {};
        var B = Q.separator === void 0 ? ", " : Q.separator,
            G = Q.dataVar === void 0 ? "data" : Q.dataVar,
            Z = "";
        for (var Y = 0; Y < A.length; Y++) {
            var J = A[Y];
            if (J) Z += G + J.dataPath + " " + J.message + B
        }
        return Z.slice(0, -B.length)
    }

    function Ba5(A, Q) {
        if (typeof Q == "string") Q = new RegExp(Q);
        return this._formats[A] = Q, this
    }

    function Ga5(A) {
        var Q;
        if (A._opts.$data) Q = om2(), A.addMetaSchema(Q, Q.$id, !0);
        if (A._opts.meta === !1) return;
        var B = _C0();
        if (A._opts.$data) B = em2(B, gn5);
        A.addMetaSchema(B, iI1, !0), A._refs["http://json-schema.org/schema"] = iI1
    }

    function Za5(A) {
        var Q = A._opts.schemas;
        if (!Q) return;
        if (Array.isArray(Q)) A.addSchema(Q);
        else
            for (var B in Q) A.addSchema(Q[B], B)
    }

    function Ya5(A) {
        for (var Q in A._opts.formats) {
            var B = A._opts.formats[Q];
            A.addFormat(Q, B)
        }
    }

    function Ja5(A) {
        for (var Q in A._opts.keywords) {
            var B = A._opts.keywords[Q];
            A.addKeyword(Q, B)
        }
    }

    function Gd2(A, Q) {
        if (A._schemas[Q] || A._refs[Q]) throw Error('schema with key or id "' + Q + '" already exists')
    }

    function Xa5(A) {
        var Q = Ad2.copy(A._opts);
        for (var B = 0; B < rm2.length; B++) delete Q[rm2[B]];
        return Q
    }

    function Ia5(A) {
        var Q = A._opts.logger;
        if (Q === !1) A.logger = {
            log: TC0,
            warn: TC0,
            error: TC0
        };
        else {
            if (Q === void 0) Q = console;
            if (!(typeof Q == "object" && Q.log && Q.warn && Q.error)) throw Error("logger must implement log, warn and error methods");
            A.logger = Q
        }
    }

    function TC0() {}
});

