class J3 {
    get description() {
        return this._def.description
    }
    _getType(A) {
        return qv(A.data)
    }
    _getOrReturnCtx(A, Q) {
        return Q || {
            common: A.parent.common,
            data: A.data,
            parsedType: qv(A.data),
            schemaErrorMap: this._def.errorMap,
            path: A.path,
            parent: A.parent
        }
    }
    _processInputParams(A) {
        return {
            status: new KF,
            ctx: {
                common: A.parent.common,
                data: A.data,
                parsedType: qv(A.data),
                schemaErrorMap: this._def.errorMap,
                path: A.path,
                parent: A.parent
            }
        }
    }
    _parseSync(A) {
        let Q = this._parse(A);
        if (sYA(Q)) throw Error("Synchronous parse encountered promise.");
        return Q
    }
    _parseAsync(A) {
        let Q = this._parse(A);
        return Promise.resolve(Q)
    }
    parse(A, Q) {
        let B = this.safeParse(A, Q);
        if (B.success) return B.data;
        throw B.error
    }
    safeParse(A, Q) {
        let B = {
                common: {
                    issues: [],
                    async: Q?.async ?? !1,
                    contextualErrorMap: Q?.errorMap
                },
                path: Q?.path || [],
                schemaErrorMap: this._def.errorMap,
                parent: null,
                data: A,
                parsedType: qv(A)
            },
            G = this._parseSync({
                data: A,
                path: B.path,
                parent: B
            });
        return mEB(B, G)
    }
    "~validate"(A) {
        let Q = {
            common: {
                issues: [],
                async: !!this["~standard"].async
            },
            path: [],
            schemaErrorMap: this._def.errorMap,
            parent: null,
            data: A,
            parsedType: qv(A)
        };
        if (!this["~standard"].async) try {
            let B = this._parseSync({
                data: A,
                path: [],
                parent: Q
            });
            return ai(B) ? {
                value: B.value
            } : {
                issues: Q.common.issues
            }
        } catch (B) {
            if (B?.message?.toLowerCase()?.includes("encountered")) this["~standard"].async = !0;
            Q.common = {
                issues: [],
                async: !0
            }
        }
        return this._parseAsync({
            data: A,
            path: [],
            parent: Q
        }).then((B) => ai(B) ? {
            value: B.value
        } : {
            issues: Q.common.issues
        })
    }
    async parseAsync(A, Q) {
        let B = await this.safeParseAsync(A, Q);
        if (B.success) return B.data;
        throw B.error
    }
    async safeParseAsync(A, Q) {
        let B = {
                common: {
                    issues: [],
                    contextualErrorMap: Q?.errorMap,
                    async: !0
                },
                path: Q?.path || [],
                schemaErrorMap: this._def.errorMap,
                parent: null,
                data: A,
                parsedType: qv(A)
            },
            G = this._parse({
                data: A,
                path: B.path,
                parent: B
            }),
            Z = await (sYA(G) ? G : Promise.resolve(G));
        return mEB(B, Z)
    }
    refine(A, Q) {
        let B = (G) => {
            if (typeof Q === "string" || typeof Q > "u") return {
                message: Q
            };
            else if (typeof Q === "function") return Q(G);
            else return Q
        };
        return this._refinement((G, Z) => {
            let Y = A(G),
                J = () => Z.addIssue({
                    code: eQ.custom,
                    ...B(G)
                });
            if (typeof Promise < "u" && Y instanceof Promise) return Y.then((X) => {
                if (!X) return J(), !1;
                else return !0
            });
            if (!Y) return J(), !1;
            else return !0
        })
    }
    refinement(A, Q) {
        return this._refinement((B, G) => {
            if (!A(B)) return G.addIssue(typeof Q === "function" ? Q(B, G) : Q), !1;
            else return !0
        })
    }
    _refinement(A) {
        return new FT({
            schema: this,
            typeName: IB.ZodEffects,
            effect: {
                type: "refinement",
                refinement: A
            }
        })
    }
    superRefine(A) {
        return this._refinement(A)
    }
    constructor(A) {
        this.spa = this.safeParseAsync, this._def = A, this.parse = this.parse.bind(this), this.safeParse = this.safeParse.bind(this), this.parseAsync = this.parseAsync.bind(this), this.safeParseAsync = this.safeParseAsync.bind(this), this.spa = this.spa.bind(this), this.refine = this.refine.bind(this), this.refinement = this.refinement.bind(this), this.superRefine = this.superRefine.bind(this), this.optional = this.optional.bind(this), this.nullable = this.nullable.bind(this), this.nullish = this.nullish.bind(this), this.array = this.array.bind(this), this.promise = this.promise.bind(this), this.or = this.or.bind(this), this.and = this.and.bind(this), this.transform = this.transform.bind(this), this.brand = this.brand.bind(this), this.default = this.default.bind(this), this.catch = this.catch.bind(this), this.describe = this.describe.bind(this), this.pipe = this.pipe.bind(this), this.readonly = this.readonly.bind(this), this.isNullable = this.isNullable.bind(this), this.isOptional = this.isOptional.bind(this), this["~standard"] = {
            version: 1,
            vendor: "zod",
            validate: (Q) => this["~validate"](Q)
        }
    }
    optional() {
        return yN.create(this, this._def)
    }
    nullable() {
        return bg.create(this, this._def)
    }
    nullish() {
        return this.nullable().optional()
    }
    array() {
        return HT.create(this)
    }
    promise() {
        return q0A.create(this, this._def)
    }
    or(A) {
        return GJA.create([this, A], this._def)
    }
    and(A) {
        return ZJA.create(this, A, this._def)
    }
    transform(A) {
        return new FT({
            ...z8(this._def),
            schema: this,
            typeName: IB.ZodEffects,
            effect: {
                type: "transform",
                transform: A
            }
        })
    }
    default (A) {
        let Q = typeof A === "function" ? A : () => A;
        return new IJA({
            ...z8(this._def),
            innerType: this,
            defaultValue: Q,
            typeName: IB.ZodDefault
        })
    }
    brand() {
        return new cA1({
            typeName: IB.ZodBranded,
            type: this,
            ...z8(this._def)
        })
    } catch (A) {
        let Q = typeof A === "function" ? A : () => A;
        return new WJA({
            ...z8(this._def),
            innerType: this,
            catchValue: Q,
            typeName: IB.ZodCatch
        })
    }
    describe(A) {
        return new this.constructor({
            ...this._def,
            description: A
        })
    }
    pipe(A) {
        return xLA.create(this, A)
    }
    readonly() {
        return KJA.create(this)
    }
    isOptional() {
        return this.safeParse(void 0).success
    }
    isNullable() {
        return this.safeParse(null).success
    }
}

