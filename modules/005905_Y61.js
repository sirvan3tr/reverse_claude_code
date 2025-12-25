var Y61 = U((tiB) => {
    Object.defineProperty(tiB, "__esModule", {
        value: !0
    });
    tiB.resolveSchema = tiB.getCompilingSchema = tiB.resolveRef = tiB.compileSchema = tiB.SchemaEnv = void 0;
    var sT = P3(),
        qh3 = G61(),
        OBA = au(),
        tT = _jA(),
        riB = C7(),
        Nh3 = PjA();
    class xjA {
        constructor(A) {
            var Q;
            this.refs = {}, this.dynamicAnchors = {};
            let B;
            if (typeof A.schema == "object") B = A.schema;
            this.schema = A.schema, this.schemaId = A.schemaId, this.root = A.root || this, this.baseId = (Q = A.baseId) !== null && Q !== void 0 ? Q : (0, tT.normalizeId)(B === null || B === void 0 ? void 0 : B[A.schemaId || "$id"]), this.schemaPath = A.schemaPath, this.localRefs = A.localRefs, this.meta = A.meta, this.$async = B === null || B === void 0 ? void 0 : B.$async, this.refs = {}
        }
    }
    tiB.SchemaEnv = xjA;

    function Y80(A) {
        let Q = siB.call(this, A);
        if (Q) return Q;
        let B = (0, tT.getFullPath)(this.opts.uriResolver, A.root.baseId),
            {
                es5: G,
                lines: Z
            } = this.opts.code,
            {
                ownProperties: Y
            } = this.opts,
            J = new sT.CodeGen(this.scope, {
                es5: G,
                lines: Z,
                ownProperties: Y
            }),
            X;
        if (A.$async) X = J.scopeValue("Error", {
            ref: qh3.default,
            code: sT._`require("ajv/dist/runtime/validation_error").default`
        });
        let I = J.scopeName("validate");
        A.validateName = I;
        let W = {
                gen: J,
                allErrors: this.opts.allErrors,
                data: OBA.default.data,
                parentData: OBA.default.parentData,
                parentDataProperty: OBA.default.parentDataProperty,
                dataNames: [OBA.default.data],
                dataPathArr: [sT.nil],
                dataLevel: 0,
                dataTypes: [],
                definedProperties: new Set,
                topSchemaRef: J.scopeValue("schema", this.opts.code.source === !0 ? {
                    ref: A.schema,
                    code: (0, sT.stringify)(A.schema)
                } : {
                    ref: A.schema
                }),
                validateName: I,
                ValidationError: X,
                schema: A.schema,
                schemaEnv: A,
                rootId: B,
                baseId: A.baseId || B,
                schemaPath: sT.nil,
                errSchemaPath: A.schemaPath || (this.opts.jtd ? "" : "#"),
                errorPath: sT._`""`,
                opts: this.opts,
                self: this
            },
            K;
        try {
            this._compilations.add(A), (0, Nh3.validateFunctionCode)(W), J.optimize(this.opts.code.optimize);
            let V = J.toString();
            if (K = `${J.scopeRefs(OBA.default.scope)}return ${V}`, this.opts.code.process) K = this.opts.code.process(K, A);
            let D = Function(`${OBA.default.self}`, `${OBA.default.scope}`, K)(this, this.scope.get());
            if (this.scope.value(I, {
                    ref: D
                }), D.errors = null, D.schema = A.schema, D.schemaEnv = A, A.$async) D.$async = !0;
            if (this.opts.code.source === !0) D.source = {
                validateName: I,
                validateCode: V,
                scopeValues: J._values
            };
            if (this.opts.unevaluated) {
                let {
                    props: F,
                    items: E
                } = W;
                if (D.evaluated = {
                        props: F instanceof sT.Name ? void 0 : F,
                        items: E instanceof sT.Name ? void 0 : E,
                        dynamicProps: F instanceof sT.Name,
                        dynamicItems: E instanceof sT.Name
                    }, D.source) D.source.evaluated = (0, sT.stringify)(D.evaluated)
            }
            return A.validate = D, A
        } catch (V) {
            if (delete A.validate, delete A.validateName, K) this.logger.error("Error compiling schema, function code:", K);
            throw V
        } finally {
            this._compilations.delete(A)
        }
    }
    tiB.compileSchema = Y80;

    function Lh3(A, Q, B) {
        var G;
        B = (0, tT.resolveUrl)(this.opts.uriResolver, Q, B);
        let Z = A.refs[B];
        if (Z) return Z;
        let Y = Rh3.call(this, A, B);
        if (Y === void 0) {
            let J = (G = A.localRefs) === null || G === void 0 ? void 0 : G[B],
                {
                    schemaId: X
                } = this.opts;
            if (J) Y = new xjA({
                schema: J,
                schemaId: X,
                root: A,
                baseId: Q
            })
        }
        if (Y === void 0) return;
        return A.refs[B] = Oh3.call(this, Y)
    }
    tiB.resolveRef = Lh3;

    function Oh3(A) {
        if ((0, tT.inlineRef)(A.schema, this.opts.inlineRefs)) return A.schema;
        return A.validate ? A : Y80.call(this, A)
    }

    function siB(A) {
        for (let Q of this._compilations)
            if (Mh3(Q, A)) return Q
    }
    tiB.getCompilingSchema = siB;

    function Mh3(A, Q) {
        return A.schema === Q.schema && A.root === Q.root && A.baseId === Q.baseId
    }

    function Rh3(A, Q) {
        let B;
        while (typeof(B = this.refs[Q]) == "string") Q = B;
        return B || this.schemas[Q] || Z61.call(this, A, Q)
    }

    function Z61(A, Q) {
        let B = this.opts.uriResolver.parse(Q),
            G = (0, tT._getFullPath)(this.opts.uriResolver, B),
            Z = (0, tT.getFullPath)(this.opts.uriResolver, A.baseId, void 0);
        if (Object.keys(A.schema).length > 0 && G === Z) return Z80.call(this, B, A);
        let Y = (0, tT.normalizeId)(G),
            J = this.refs[Y] || this.schemas[Y];
        if (typeof J == "string") {
            let X = Z61.call(this, A, J);
            if (typeof(X === null || X === void 0 ? void 0 : X.schema) !== "object") return;
            return Z80.call(this, B, X)
        }
        if (typeof(J === null || J === void 0 ? void 0 : J.schema) !== "object") return;
        if (!J.validate) Y80.call(this, J);
        if (Y === (0, tT.normalizeId)(Q)) {
            let {
                schema: X
            } = J, {
                schemaId: I
            } = this.opts, W = X[I];
            if (W) Z = (0, tT.resolveUrl)(this.opts.uriResolver, Z, W);
            return new xjA({
                schema: X,
                schemaId: I,
                root: A,
                baseId: Z
            })
        }
        return Z80.call(this, B, J)
    }
    tiB.resolveSchema = Z61;
    var _h3 = new Set(["properties", "patternProperties", "enum", "dependencies", "definitions"]);

    function Z80(A, {
        baseId: Q,
        schema: B,
        root: G
    }) {
        var Z;
        if (((Z = A.fragment) === null || Z === void 0 ? void 0 : Z[0]) !== "/") return;
        for (let X of A.fragment.slice(1).split("/")) {
            if (typeof B === "boolean") return;
            let I = B[(0, riB.unescapeFragment)(X)];
            if (I === void 0) return;
            B = I;
            let W = typeof B === "object" && B[this.opts.schemaId];
            if (!_h3.has(X) && W) Q = (0, tT.resolveUrl)(this.opts.uriResolver, Q, W)
        }
        let Y;
        if (typeof B != "boolean" && B.$ref && !(0, riB.schemaHasRulesButRef)(B, this.RULES)) {
            let X = (0, tT.resolveUrl)(this.opts.uriResolver, Q, B.$ref);
            Y = Z61.call(this, G, X)
        }
        let {
            schemaId: J
        } = this.opts;
        if (Y = Y || new xjA({
                schema: B,
                schemaId: J,
                root: G,
                baseId: Q
            }), Y.schema !== Y.root.schema) return Y;
        return
    }
});
