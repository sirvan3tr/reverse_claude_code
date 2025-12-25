var UwA = U((FAG, uhQ) => {
    var {
        isBlobLike: paA,
        iteratorMixin: XG8
    } = KN(), {
        kState: $C
    } = fl(), {
        kEnumerableProperty: SGA
    } = N3(), {
        FileLike: bhQ,
        isFileLike: IG8
    } = Nf1(), {
        webidl: UY
    } = BF(), {
        File: ghQ
    } = LA("node:buffer"), fhQ = LA("node:util"), hhQ = globalThis.File ?? ghQ;
    class vy {
        constructor(A) {
            if (UY.util.markAsUncloneable(this), A !== void 0) throw UY.errors.conversionFailed({
                prefix: "FormData constructor",
                argument: "Argument 1",
                types: ["undefined"]
            });
            this[$C] = []
        }
        append(A, Q, B = void 0) {
            UY.brandCheck(this, vy);
            let G = "FormData.append";
            if (UY.argumentLengthCheck(arguments, 2, G), arguments.length === 3 && !paA(Q)) throw TypeError("Failed to execute 'append' on 'FormData': parameter 2 is not of type 'Blob'");
            A = UY.converters.USVString(A, G, "name"), Q = paA(Q) ? UY.converters.Blob(Q, G, "value", {
                strict: !1
            }) : UY.converters.USVString(Q, G, "value"), B = arguments.length === 3 ? UY.converters.USVString(B, G, "filename") : void 0;
            let Z = Lf1(A, Q, B);
            this[$C].push(Z)
        }
        delete(A) {
            UY.brandCheck(this, vy);
            let Q = "FormData.delete";
            UY.argumentLengthCheck(arguments, 1, Q), A = UY.converters.USVString(A, Q, "name"), this[$C] = this[$C].filter((B) => B.name !== A)
        }
        get(A) {
            UY.brandCheck(this, vy);
            let Q = "FormData.get";
            UY.argumentLengthCheck(arguments, 1, Q), A = UY.converters.USVString(A, Q, "name");
            let B = this[$C].findIndex((G) => G.name === A);
            if (B === -1) return null;
            return this[$C][B].value
        }
        getAll(A) {
            UY.brandCheck(this, vy);
            let Q = "FormData.getAll";
            return UY.argumentLengthCheck(arguments, 1, Q), A = UY.converters.USVString(A, Q, "name"), this[$C].filter((B) => B.name === A).map((B) => B.value)
        }
        has(A) {
            UY.brandCheck(this, vy);
            let Q = "FormData.has";
            return UY.argumentLengthCheck(arguments, 1, Q), A = UY.converters.USVString(A, Q, "name"), this[$C].findIndex((B) => B.name === A) !== -1
        }
        set(A, Q, B = void 0) {
            UY.brandCheck(this, vy);
            let G = "FormData.set";
            if (UY.argumentLengthCheck(arguments, 2, G), arguments.length === 3 && !paA(Q)) throw TypeError("Failed to execute 'set' on 'FormData': parameter 2 is not of type 'Blob'");
            A = UY.converters.USVString(A, G, "name"), Q = paA(Q) ? UY.converters.Blob(Q, G, "name", {
                strict: !1
            }) : UY.converters.USVString(Q, G, "name"), B = arguments.length === 3 ? UY.converters.USVString(B, G, "name") : void 0;
            let Z = Lf1(A, Q, B),
                Y = this[$C].findIndex((J) => J.name === A);
            if (Y !== -1) this[$C] = [...this[$C].slice(0, Y), Z, ...this[$C].slice(Y + 1).filter((J) => J.name !== A)];
            else this[$C].push(Z)
        } [fhQ.inspect.custom](A, Q) {
            let B = this[$C].reduce((Z, Y) => {
                if (Z[Y.name])
                    if (Array.isArray(Z[Y.name])) Z[Y.name].push(Y.value);
                    else Z[Y.name] = [Z[Y.name], Y.value];
                else Z[Y.name] = Y.value;
                return Z
            }, {
                __proto__: null
            });
            Q.depth ??= A, Q.colors ??= !0;
            let G = fhQ.formatWithOptions(Q, B);
            return `FormData ${G.slice(G.indexOf("]")+2)}`
        }
    }
    XG8("FormData", vy, $C, "name", "value");
    Object.defineProperties(vy.prototype, {
        append: SGA,
        delete: SGA,
        get: SGA,
        getAll: SGA,
        has: SGA,
        set: SGA,
        [Symbol.toStringTag]: {
            value: "FormData",
            configurable: !0
        }
    });

    function Lf1(A, Q, B) {
        if (typeof Q === "string");
        else {
            if (!IG8(Q)) Q = Q instanceof Blob ? new hhQ([Q], "blob", {
                type: Q.type
            }) : new bhQ(Q, "blob", {
                type: Q.type
            });
            if (B !== void 0) {
                let G = {
                    type: Q.type,
                    lastModified: Q.lastModified
                };
                Q = Q instanceof ghQ ? new hhQ([Q], B, G) : new bhQ(Q, B, G)
            }
        }
        return {
            name: A,
            value: Q
        }
    }
    uhQ.exports = {
        FormData: vy,
        makeEntry: Lf1
    }
});
