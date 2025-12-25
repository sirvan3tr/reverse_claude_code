class X41 {
    constructor(A) {
        this.counter = 0, this.metadataRegistry = A?.metadata ?? Ak, this.target = A?.target ?? "draft-2020-12", this.unrepresentable = A?.unrepresentable ?? "throw", this.override = A?.override ?? (() => {}), this.io = A?.io ?? "output", this.seen = new Map
    }
    process(A, Q = {
        path: [],
        schemaPath: []
    }) {
        var B;
        let G = A._zod.def,
            Z = {
                guid: "uuid",
                url: "uri",
                datetime: "date-time",
                json_string: "json-string",
                regex: ""
            },
            Y = this.seen.get(A);
        if (Y) {
            if (Y.count++, Q.schemaPath.includes(A)) Y.cycle = Q.path;
            return Y.schema
        }
        let J = {
            schema: {},
            count: 1,
            cycle: void 0,
            path: Q.path
        };
        this.seen.set(A, J);
        let X = A._zod.toJSONSchema?.();
        if (X) J.schema = X;
        else {
            let K = {
                    ...Q,
                    schemaPath: [...Q.schemaPath, A],
                    path: Q.path
                },
                V = A._zod.parent;
            if (V) J.ref = V, this.process(V, K), this.seen.get(V).isParent = !0;
            else {
                let H = J.schema;
                switch (G.type) {
                    case "string": {
                        let D = H;
                        D.type = "string";
                        let {
                            minimum: F,
                            maximum: E,
                            format: z,
                            patterns: $,
                            contentEncoding: L
                        } = A._zod.bag;
                        if (typeof F === "number") D.minLength = F;
                        if (typeof E === "number") D.maxLength = E;
                        if (z) {
                            if (D.format = Z[z] ?? z, D.format === "") delete D.format
                        }
                        if (L) D.contentEncoding = L;
                        if ($ && $.size > 0) {
                            let N = [...$];
                            if (N.length === 1) D.pattern = N[0].source;
                            else if (N.length > 1) J.schema.allOf = [...N.map((M) => ({
                                ...this.target === "draft-7" ? {
                                    type: "string"
                                } : {},
                                pattern: M.source
                            }))]
                        }
                        break
                    }
                    case "number": {
                        let D = H,
                            {
                                minimum: F,
                                maximum: E,
                                format: z,
                                multipleOf: $,
                                exclusiveMaximum: L,
                                exclusiveMinimum: N
                            } = A._zod.bag;
                        if (typeof z === "string" && z.includes("int")) D.type = "integer";
                        else D.type = "number";
                        if (typeof N === "number") D.exclusiveMinimum = N;
                        if (typeof F === "number") {
                            if (D.minimum = F, typeof N === "number")
                                if (N >= F) delete D.minimum;
                                else delete D.exclusiveMinimum
                        }
                        if (typeof L === "number") D.exclusiveMaximum = L;
                        if (typeof E === "number") {
                            if (D.maximum = E, typeof L === "number")
                                if (L <= E) delete D.maximum;
                                else delete D.exclusiveMaximum
                        }
                        if (typeof $ === "number") D.multipleOf = $;
                        break
                    }
                    case "boolean": {
                        let D = H;
                        D.type = "boolean";
                        break
                    }
                    case "bigint": {
                        if (this.unrepresentable === "throw") throw Error("BigInt cannot be represented in JSON Schema");
                        break
                    }
                    case "symbol": {
                        if (this.unrepresentable === "throw") throw Error("Symbols cannot be represented in JSON Schema");
                        break
                    }
                    case "null": {
                        H.type = "null";
                        break
                    }
                    case "any":
                        break;
                    case "unknown":
                        break;
                    case "undefined":
                    case "never": {
                        H.not = {};
                        break
                    }
                    case "void": {
                        if (this.unrepresentable === "throw") throw Error("Void cannot be represented in JSON Schema");
                        break
                    }
                    case "date": {
                        if (this.unrepresentable === "throw") throw Error("Date cannot be represented in JSON Schema");
                        break
                    }
                    case "array": {
                        let D = H,
                            {
                                minimum: F,
                                maximum: E
                            } = A._zod.bag;
                        if (typeof F === "number") D.minItems = F;
                        if (typeof E === "number") D.maxItems = E;
                        D.type = "array", D.items = this.process(G.element, {
                            ...K,
                            path: [...K.path, "items"]
                        });
                        break
                    }
                    case "object": {
                        let D = H;
                        D.type = "object", D.properties = {};
                        let F = G.shape;
                        for (let $ in F) D.properties[$] = this.process(F[$], {
                            ...K,
                            path: [...K.path, "properties", $]
                        });
                        let E = new Set(Object.keys(F)),
                            z = new Set([...E].filter(($) => {
                                let L = G.shape[$]._zod;
                                if (this.io === "input") return L.optin === void 0;
                                else return L.optout === void 0
                            }));
                        if (z.size > 0) D.required = Array.from(z);
                        if (G.catchall?._zod.def.type === "never") D.additionalProperties = !1;
                        else if (!G.catchall) {
                            if (this.io === "output") D.additionalProperties = !1
                        } else if (G.catchall) D.additionalProperties = this.process(G.catchall, {
                            ...K,
                            path: [...K.path, "additionalProperties"]
                        });
                        break
                    }
                    case "union": {
                        let D = H;
                        D.anyOf = G.options.map((F, E) => this.process(F, {
                            ...K,
                            path: [...K.path, "anyOf", E]
                        }));
                        break
                    }
                    case "intersection": {
                        let D = H,
                            F = this.process(G.left, {
                                ...K,
                                path: [...K.path, "allOf", 0]
                            }),
                            E = this.process(G.right, {
                                ...K,
                                path: [...K.path, "allOf", 1]
                            }),
                            z = (L) => ("allOf" in L) && Object.keys(L).length === 1,
                            $ = [...z(F) ? F.allOf : [F], ...z(E) ? E.allOf : [E]];
                        D.allOf = $;
                        break
                    }
                    case "tuple": {
                        let D = H;
                        D.type = "array";
                        let F = G.items.map(($, L) => this.process($, {
                            ...K,
                            path: [...K.path, "prefixItems", L]
                        }));
                        if (this.target === "draft-2020-12") D.prefixItems = F;
                        else D.items = F;
                        if (G.rest) {
                            let $ = this.process(G.rest, {
                                ...K,
                                path: [...K.path, "items"]
                            });
                            if (this.target === "draft-2020-12") D.items = $;
                            else D.additionalItems = $
                        }
                        if (G.rest) D.items = this.process(G.rest, {
                            ...K,
                            path: [...K.path, "items"]
                        });
                        let {
                            minimum: E,
                            maximum: z
                        } = A._zod.bag;
                        if (typeof E === "number") D.minItems = E;
                        if (typeof z === "number") D.maxItems = z;
                        break
                    }
                    case "record": {
                        let D = H;
                        D.type = "object", D.propertyNames = this.process(G.keyType, {
                            ...K,
                            path: [...K.path, "propertyNames"]
                        }), D.additionalProperties = this.process(G.valueType, {
                            ...K,
                            path: [...K.path, "additionalProperties"]
                        });
                        break
                    }
                    case "map": {
                        if (this.unrepresentable === "throw") throw Error("Map cannot be represented in JSON Schema");
                        break
                    }
                    case "set": {
                        if (this.unrepresentable === "throw") throw Error("Set cannot be represented in JSON Schema");
                        break
                    }
                    case "enum": {
                        let D = H,
                            F = w_A(G.entries);
                        if (F.every((E) => typeof E === "number")) D.type = "number";
                        if (F.every((E) => typeof E === "string")) D.type = "string";
                        D.enum = F;
                        break
                    }
                    case "literal": {
                        let D = H,
                            F = [];
                        for (let E of G.values)
                            if (E === void 0) {
                                if (this.unrepresentable === "throw") throw Error("Literal `undefined` cannot be represented in JSON Schema")
                            } else if (typeof E === "bigint")
                            if (this.unrepresentable === "throw") throw Error("BigInt literals cannot be represented in JSON Schema");
                            else F.push(Number(E));
                        else F.push(E);
                        if (F.length === 0);
                        else if (F.length === 1) {
                            let E = F[0];
                            D.type = E === null ? "null" : typeof E, D.const = E
                        } else {
                            if (F.every((E) => typeof E === "number")) D.type = "number";
                            if (F.every((E) => typeof E === "string")) D.type = "string";
                            if (F.every((E) => typeof E === "boolean")) D.type = "string";
                            if (F.every((E) => E === null)) D.type = "null";
                            D.enum = F
                        }
                        break
                    }
                    case "file": {
                        let D = H,
                            F = {
                                type: "string",
                                format: "binary",
                                contentEncoding: "binary"
                            },
                            {
                                minimum: E,
                                maximum: z,
                                mime: $
                            } = A._zod.bag;
                        if (E !== void 0) F.minLength = E;
                        if (z !== void 0) F.maxLength = z;
                        if ($)
                            if ($.length === 1) F.contentMediaType = $[0], Object.assign(D, F);
                            else D.anyOf = $.map((L) => {
                                return {
                                    ...F,
                                    contentMediaType: L
                                }
                            });
                        else Object.assign(D, F);
                        break
                    }
                    case "transform": {
                        if (this.unrepresentable === "throw") throw Error("Transforms cannot be represented in JSON Schema");
                        break
                    }
                    case "nullable": {
                        let D = this.process(G.innerType, K);
                        H.anyOf = [D, {
                            type: "null"
                        }];
                        break
                    }
                    case "nonoptional": {
                        this.process(G.innerType, K), J.ref = G.innerType;
                        break
                    }
                    case "success": {
                        let D = H;
                        D.type = "boolean";
                        break
                    }
                    case "default": {
                        this.process(G.innerType, K), J.ref = G.innerType, H.default = JSON.parse(JSON.stringify(G.defaultValue));
                        break
                    }
                    case "prefault": {
                        if (this.process(G.innerType, K), J.ref = G.innerType, this.io === "input") H._prefault = JSON.parse(JSON.stringify(G.defaultValue));
                        break
                    }
                    case "catch": {
                        this.process(G.innerType, K), J.ref = G.innerType;
                        let D;
                        try {
                            D = G.catchValue(void 0)
                        } catch {
                            throw Error("Dynamic catch values are not supported in JSON Schema")
                        }
                        H.default = D;
                        break
                    }
                    case "nan": {
                        if (this.unrepresentable === "throw") throw Error("NaN cannot be represented in JSON Schema");
                        break
                    }
                    case "template_literal": {
                        let D = H,
                            F = A._zod.pattern;
                        if (!F) throw Error("Pattern not found in template literal");
                        D.type = "string", D.pattern = F.source;
                        break
                    }
                    case "pipe": {
                        let D = this.io === "input" ? G.in._zod.def.type === "transform" ? G.out : G.in : G.out;
                        this.process(D, K), J.ref = D;
                        break
                    }
                    case "readonly": {
                        this.process(G.innerType, K), J.ref = G.innerType, H.readOnly = !0;
                        break
                    }
                    case "promise": {
                        this.process(G.innerType, K), J.ref = G.innerType;
                        break
                    }
                    case "optional": {
                        this.process(G.innerType, K), J.ref = G.innerType;
                        break
                    }
                    case "lazy": {
                        let D = A._zod.innerType;
                        this.process(D, K), J.ref = D;
                        break
                    }
                    case "custom": {
                        if (this.unrepresentable === "throw") throw Error("Custom types cannot be represented in JSON Schema");
                        break
                    }
                    default:
                }
            }
        }
        let I = this.metadataRegistry.get(A);
        if (I) Object.assign(J.schema, I);
        if (this.io === "input" && MV(A)) delete J.schema.examples, delete J.schema.default;
        if (this.io === "input" && J.schema._prefault)(B = J.schema).default ?? (B.default = J.schema._prefault);
        return delete J.schema._prefault, this.seen.get(A).schema
    }
    emit(A, Q) {
        let B = {
                cycles: Q?.cycles ?? "ref",
                reused: Q?.reused ?? "inline",
                external: Q?.external ?? void 0
            },
            G = this.seen.get(A);
        if (!G) throw Error("Unprocessed schema. This is a bug in Zod.");
        let Z = (W) => {
                let K = this.target === "draft-2020-12" ? "$defs" : "definitions";
                if (B.external) {
                    let F = B.external.registry.get(W[0])?.id;
                    if (F) return {
                        ref: B.external.uri(F)
                    };
                    let E = W[1].defId ?? W[1].schema.id ?? `schema${this.counter++}`;
                    return W[1].defId = E, {
                        defId: E,
                        ref: `${B.external.uri("__shared")}#/${K}/${E}`
                    }
                }
                if (W[1] === G) return {
                    ref: "#"
                };
                let H = `${"#"}/${K}/`,
                    D = W[1].schema.id ?? `__schema${this.counter++}`;
                return {
                    defId: D,
                    ref: H + D
                }
            },
            Y = (W) => {
                if (W[1].schema.$ref) return;
                let K = W[1],
                    {
                        ref: V,
                        defId: H
                    } = Z(W);
                if (K.def = {
                        ...K.schema
                    }, H) K.defId = H;
                let D = K.schema;
                for (let F in D) delete D[F];
                D.$ref = V
            };
        for (let W of this.seen.entries()) {
            let K = W[1];
            if (A === W[0]) {
                Y(W);
                continue
            }
            if (B.external) {
                let H = B.external.registry.get(W[0])?.id;
                if (A !== W[0] && H) {
                    Y(W);
                    continue
                }
            }
            if (this.metadataRegistry.get(W[0])?.id) {
                Y(W);
                continue
            }
            if (K.cycle) {
                if (B.cycles === "throw") throw Error(`Cycle detected: #/${K.cycle?.join("/")}/<root>

Set the \`cycles\` parameter to \`"ref"\` to resolve cyclical schemas with defs.`);
                else if (B.cycles === "ref") Y(W);
                continue
            }
            if (K.count > 1) {
                if (B.reused === "ref") {
                    Y(W);
                    continue
                }
            }
        }
        let J = (W, K) => {
            let V = this.seen.get(W),
                H = V.def ?? V.schema,
                D = {
                    ...H
                };
            if (V.ref === null) return;
            let F = V.ref;
            if (V.ref = null, F) {
                J(F, K);
                let E = this.seen.get(F).schema;
                if (E.$ref && K.target === "draft-7") H.allOf = H.allOf ?? [], H.allOf.push(E);
                else Object.assign(H, E), Object.assign(H, D)
            }
            if (!V.isParent) this.override({
                zodSchema: W,
                jsonSchema: H,
                path: V.path ?? []
            })
        };
        for (let W of [...this.seen.entries()].reverse()) J(W[0], {
            target: this.target
        });
        let X = {};
        if (this.target === "draft-2020-12") X.$schema = "https://json-schema.org/draft/2020-12/schema";
        else if (this.target === "draft-7") X.$schema = "http://json-schema.org/draft-07/schema#";
        else console.warn(`Invalid target: ${this.target}`);
        Object.assign(X, G.def);
        let I = B.external?.defs ?? {};
        for (let W of this.seen.entries()) {
            let K = W[1];
            if (K.def && K.defId) I[K.defId] = K.def
        }
        if (!B.external && Object.keys(I).length > 0)
            if (this.target === "draft-2020-12") X.$defs = I;
            else X.definitions = I;
        try {
            return JSON.parse(JSON.stringify(X))
        } catch (W) {
            throw Error("Error converting schema to JSON.")
        }
    }
}

