var m61 = U((_sB) => {
    Object.defineProperty(_sB, "__esModule", {
        value: !0
    });
    _sB.resolveSchema = _sB.getCompilingSchema = _sB.resolveRef = _sB.compileSchema = _sB.SchemaEnv = void 0;
    var BP = m8(),
        Ni3 = g61(),
        PBA = eu(),
        GP = ojA(),
        MsB = $7(),
        Li3 = tjA();
    class ATA {
        constructor(A) {
            var Q;
            this.refs = {}, this.dynamicAnchors = {};
            let B;
            if (typeof A.schema == "object") B = A.schema;
            this.schema = A.schema, this.schemaId = A.schemaId, this.root = A.root || this, this.baseId = (Q = A.baseId) !== null && Q !== void 0 ? Q : (0, GP.normalizeId)(B === null || B === void 0 ? void 0 : B[A.schemaId || "$id"]), this.schemaPath = A.schemaPath, this.localRefs = A.localRefs, this.meta = A.meta, this.$async = B === null || B === void 0 ? void 0 : B.$async, this.refs = {}
        }
    }
    _sB.SchemaEnv = ATA;

    function G30(A) {
        let Q = RsB.call(this, A);
        if (Q) return Q;
        let B = (0, GP.getFullPath)(this.opts.uriResolver, A.root.baseId),
            {
                es5: G,
                lines: Z
            } = this.opts.code,
            {
                ownProperties: Y
            } = this.opts,
            J = new BP.CodeGen(this.scope, {
                es5: G,
                lines: Z,
                ownProperties: Y
            }),
            X;
        if (A.$async) X = J.scopeValue("Error", {
            ref: Ni3.default,
            code: BP._`require("ajv/dist/runtime/validation_error").default`
        });
        let I = J.scopeName("validate");
        A.validateName = I;
        let W = {
                gen: J,
                allErrors: this.opts.allErrors,
                data: PBA.default.data,
                parentData: PBA.default.parentData,
                parentDataProperty: PBA.default.parentDataProperty,
                dataNames: [PBA.default.data],
                dataPathArr: [BP.nil],
                dataLevel: 0,
                dataTypes: [],
                definedProperties: new Set,
                topSchemaRef: J.scopeValue("schema", this.opts.code.source === !0 ? {
                    ref: A.schema,
                    code: (0, BP.stringify)(A.schema)
                } : {
                    ref: A.schema
                }),
                validateName: I,
                ValidationError: X,
                schema: A.schema,
                schemaEnv: A,
                rootId: B,
                baseId: A.baseId || B,
                schemaPath: BP.nil,
                errSchemaPath: A.schemaPath || (this.opts.jtd ? "" : "#"),
                errorPath: BP._`""`,
                opts: this.opts,
                self: this
            },
            K;
        try {
            this._compilations.add(A), (0, Li3.validateFunctionCode)(W), J.optimize(this.opts.code.optimize);
            let V = J.toString();
            if (K = `${J.scopeRefs(PBA.default.scope)}return ${V}`, this.opts.code.process) K = this.opts.code.process(K, A);
            let D = Function(`${PBA.default.self}`, `${PBA.default.scope}`, K)(this, this.scope.get());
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
                        props: F instanceof BP.Name ? void 0 : F,
                        items: E instanceof BP.Name ? void 0 : E,
                        dynamicProps: F instanceof BP.Name,
                        dynamicItems: E instanceof BP.Name
                    }, D.source) D.source.evaluated = (0, BP.stringify)(D.evaluated)
            }
            return A.validate = D, A
        } catch (V) {
            if (delete A.validate, delete A.validateName, K) this.logger.error("Error compiling schema, function code:", K);
            throw V
        } finally {
            this._compilations.delete(A)
        }
    }
    _sB.compileSchema = G30;

    function Oi3(A, Q, B) {
        var G;
        B = (0, GP.resolveUrl)(this.opts.uriResolver, Q, B);
        let Z = A.refs[B];
        if (Z) return Z;
        let Y = _i3.call(this, A, B);
        if (Y === void 0) {
            let J = (G = A.localRefs) === null || G === void 0 ? void 0 : G[B],
                {
                    schemaId: X
                } = this.opts;
            if (J) Y = new ATA({
                schema: J,
                schemaId: X,
                root: A,
                baseId: Q
            })
        }
        if (Y === void 0) return;
        return A.refs[B] = Mi3.call(this, Y)
    }
    _sB.resolveRef = Oi3;

    function Mi3(A) {
        if ((0, GP.inlineRef)(A.schema, this.opts.inlineRefs)) return A.schema;
        return A.validate ? A : G30.call(this, A)
    }

    function RsB(A) {
        for (let Q of this._compilations)
            if (Ri3(Q, A)) return Q
    }
    _sB.getCompilingSchema = RsB;

    function Ri3(A, Q) {
        return A.schema === Q.schema && A.root === Q.root && A.baseId === Q.baseId
    }

    function _i3(A, Q) {
        let B;
        while (typeof(B = this.refs[Q]) == "string") Q = B;
        return B || this.schemas[Q] || u61.call(this, A, Q)
    }

    function u61(A, Q) {
        let B = this.opts.uriResolver.parse(Q),
            G = (0, GP._getFullPath)(this.opts.uriResolver, B),
            Z = (0, GP.getFullPath)(this.opts.uriResolver, A.baseId, void 0);
        if (Object.keys(A.schema).length > 0 && G === Z) return B30.call(this, B, A);
        let Y = (0, GP.normalizeId)(G),
            J = this.refs[Y] || this.schemas[Y];
        if (typeof J == "string") {
            let X = u61.call(this, A, J);
            if (typeof(X === null || X === void 0 ? void 0 : X.schema) !== "object") return;
            return B30.call(this, B, X)
        }
        if (typeof(J === null || J === void 0 ? void 0 : J.schema) !== "object") return;
        if (!J.validate) G30.call(this, J);
        if (Y === (0, GP.normalizeId)(Q)) {
            let {
                schema: X
            } = J, {
                schemaId: I
            } = this.opts, W = X[I];
            if (W) Z = (0, GP.resolveUrl)(this.opts.uriResolver, Z, W);
            return new ATA({
                schema: X,
                schemaId: I,
                root: A,
                baseId: Z
            })
        }
        return B30.call(this, B, J)
    }
    _sB.resolveSchema = u61;
    var ji3 = new Set(["properties", "patternProperties", "enum", "dependencies", "definitions"]);

    function B30(A, {
        baseId: Q,
        schema: B,
        root: G
    }) {
        var Z;
        if (((Z = A.fragment) === null || Z === void 0 ? void 0 : Z[0]) !== "/") return;
        for (let X of A.fragment.slice(1).split("/")) {
            if (typeof B === "boolean") return;
            let I = B[(0, MsB.unescapeFragment)(X)];
            if (I === void 0) return;
            B = I;
            let W = typeof B === "object" && B[this.opts.schemaId];
            if (!ji3.has(X) && W) Q = (0, GP.resolveUrl)(this.opts.uriResolver, Q, W)
        }
        let Y;
        if (typeof B != "boolean" && B.$ref && !(0, MsB.schemaHasRulesButRef)(B, this.RULES)) {
            let X = (0, GP.resolveUrl)(this.opts.uriResolver, Q, B.$ref);
            Y = u61.call(this, G, X)
        }
        let {
            schemaId: J
        } = this.opts;
        if (Y = Y || new ATA({
                schema: B,
                schemaId: J,
                root: G,
                baseId: Q
            }), Y.schema !== Y.root.schema) return Y;
        return
    }
});
