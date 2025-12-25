var j0Q = U((_f7, _0Q) => {
    var d3, z04 = Aw1(),
        C04 = F1Q(),
        $04 = z1Q(),
        U04 = $1Q(),
        w04 = w1Q(),
        l3A = N1Q(),
        c3A = VmA(),
        q04 = M1Q(),
        N04 = _1Q(),
        L04 = T1Q(),
        O04 = S1Q(),
        M04 = y1Q(),
        R04 = k1Q(),
        _04 = f1Q(),
        j04 = m1Q(),
        M0Q = Function,
        Iw1 = function(A) {
            try {
                return M0Q('"use strict"; return (' + A + ").constructor;")()
            } catch (Q) {}
        },
        NzA = Qw1(),
        T04 = i1Q(),
        Ww1 = function() {
            throw new c3A
        },
        P04 = NzA ? function() {
            try {
                return arguments.callee, Ww1
            } catch (A) {
                try {
                    return NzA(arguments, "callee").get
                } catch (Q) {
                    return Ww1
                }
            }
        }() : Ww1,
        d3A = r1Q()(),
        $H = q0Q(),
        S04 = Zw1(),
        x04 = Gw1(),
        R0Q = Yw1(),
        LzA = FmA(),
        p3A = {},
        y04 = typeof Uint8Array > "u" || !$H ? d3 : $H(Uint8Array),
        Ke = {
            __proto__: null,
            "%AggregateError%": typeof AggregateError > "u" ? d3 : AggregateError,
            "%Array%": Array,
            "%ArrayBuffer%": typeof ArrayBuffer > "u" ? d3 : ArrayBuffer,
            "%ArrayIteratorPrototype%": d3A && $H ? $H([][Symbol.iterator]()) : d3,
            "%AsyncFromSyncIteratorPrototype%": d3,
            "%AsyncFunction%": p3A,
            "%AsyncGenerator%": p3A,
            "%AsyncGeneratorFunction%": p3A,
            "%AsyncIteratorPrototype%": p3A,
            "%Atomics%": typeof Atomics > "u" ? d3 : Atomics,
            "%BigInt%": typeof BigInt > "u" ? d3 : BigInt,
            "%BigInt64Array%": typeof BigInt64Array > "u" ? d3 : BigInt64Array,
            "%BigUint64Array%": typeof BigUint64Array > "u" ? d3 : BigUint64Array,
            "%Boolean%": Boolean,
            "%DataView%": typeof DataView > "u" ? d3 : DataView,
            "%Date%": Date,
            "%decodeURI%": decodeURI,
            "%decodeURIComponent%": decodeURIComponent,
            "%encodeURI%": encodeURI,
            "%encodeURIComponent%": encodeURIComponent,
            "%Error%": C04,
            "%eval%": eval,
            "%EvalError%": $04,
            "%Float16Array%": typeof Float16Array > "u" ? d3 : Float16Array,
            "%Float32Array%": typeof Float32Array > "u" ? d3 : Float32Array,
            "%Float64Array%": typeof Float64Array > "u" ? d3 : Float64Array,
            "%FinalizationRegistry%": typeof FinalizationRegistry > "u" ? d3 : FinalizationRegistry,
            "%Function%": M0Q,
            "%GeneratorFunction%": p3A,
            "%Int8Array%": typeof Int8Array > "u" ? d3 : Int8Array,
            "%Int16Array%": typeof Int16Array > "u" ? d3 : Int16Array,
            "%Int32Array%": typeof Int32Array > "u" ? d3 : Int32Array,
            "%isFinite%": isFinite,
            "%isNaN%": isNaN,
            "%IteratorPrototype%": d3A && $H ? $H($H([][Symbol.iterator]())) : d3,
            "%JSON%": typeof JSON === "object" ? JSON : d3,
            "%Map%": typeof Map > "u" ? d3 : Map,
            "%MapIteratorPrototype%": typeof Map > "u" || !d3A || !$H ? d3 : $H(new Map()[Symbol.iterator]()),
            "%Math%": Math,
            "%Number%": Number,
            "%Object%": z04,
            "%Object.getOwnPropertyDescriptor%": NzA,
            "%parseFloat%": parseFloat,
            "%parseInt%": parseInt,
            "%Promise%": typeof Promise > "u" ? d3 : Promise,
            "%Proxy%": typeof Proxy > "u" ? d3 : Proxy,
            "%RangeError%": U04,
            "%ReferenceError%": w04,
            "%Reflect%": typeof Reflect > "u" ? d3 : Reflect,
            "%RegExp%": RegExp,
            "%Set%": typeof Set > "u" ? d3 : Set,
            "%SetIteratorPrototype%": typeof Set > "u" || !d3A || !$H ? d3 : $H(new Set()[Symbol.iterator]()),
            "%SharedArrayBuffer%": typeof SharedArrayBuffer > "u" ? d3 : SharedArrayBuffer,
            "%String%": String,
            "%StringIteratorPrototype%": d3A && $H ? $H("" [Symbol.iterator]()) : d3,
            "%Symbol%": d3A ? Symbol : d3,
            "%SyntaxError%": l3A,
            "%ThrowTypeError%": P04,
            "%TypedArray%": y04,
            "%TypeError%": c3A,
            "%Uint8Array%": typeof Uint8Array > "u" ? d3 : Uint8Array,
            "%Uint8ClampedArray%": typeof Uint8ClampedArray > "u" ? d3 : Uint8ClampedArray,
            "%Uint16Array%": typeof Uint16Array > "u" ? d3 : Uint16Array,
            "%Uint32Array%": typeof Uint32Array > "u" ? d3 : Uint32Array,
            "%URIError%": q04,
            "%WeakMap%": typeof WeakMap > "u" ? d3 : WeakMap,
            "%WeakRef%": typeof WeakRef > "u" ? d3 : WeakRef,
            "%WeakSet%": typeof WeakSet > "u" ? d3 : WeakSet,
            "%Function.prototype.call%": LzA,
            "%Function.prototype.apply%": R0Q,
            "%Object.defineProperty%": T04,
            "%Object.getPrototypeOf%": S04,
            "%Math.abs%": N04,
            "%Math.floor%": L04,
            "%Math.max%": O04,
            "%Math.min%": M04,
            "%Math.pow%": R04,
            "%Math.round%": _04,
            "%Math.sign%": j04,
            "%Reflect.getPrototypeOf%": x04
        };
    if ($H) try {
        null.error
    } catch (A) {
        Kw1 = $H($H(A)), Ke["%Error.prototype%"] = Kw1
    }
    var Kw1, v04 = function A(Q) {
            var B;
            if (Q === "%AsyncFunction%") B = Iw1("async function () {}");
            else if (Q === "%GeneratorFunction%") B = Iw1("function* () {}");
            else if (Q === "%AsyncGeneratorFunction%") B = Iw1("async function* () {}");
            else if (Q === "%AsyncGenerator%") {
                var G = A("%AsyncGeneratorFunction%");
                if (G) B = G.prototype
            } else if (Q === "%AsyncIteratorPrototype%") {
                var Z = A("%AsyncGenerator%");
                if (Z && $H) B = $H(Z.prototype)
            }
            return Ke[Q] = B, B
        },
        L0Q = {
            __proto__: null,
            "%ArrayBufferPrototype%": ["ArrayBuffer", "prototype"],
            "%ArrayPrototype%": ["Array", "prototype"],
            "%ArrayProto_entries%": ["Array", "prototype", "entries"],
            "%ArrayProto_forEach%": ["Array", "prototype", "forEach"],
            "%ArrayProto_keys%": ["Array", "prototype", "keys"],
            "%ArrayProto_values%": ["Array", "prototype", "values"],
            "%AsyncFunctionPrototype%": ["AsyncFunction", "prototype"],
            "%AsyncGenerator%": ["AsyncGeneratorFunction", "prototype"],
            "%AsyncGeneratorPrototype%": ["AsyncGeneratorFunction", "prototype", "prototype"],
            "%BooleanPrototype%": ["Boolean", "prototype"],
            "%DataViewPrototype%": ["DataView", "prototype"],
            "%DatePrototype%": ["Date", "prototype"],
            "%ErrorPrototype%": ["Error", "prototype"],
            "%EvalErrorPrototype%": ["EvalError", "prototype"],
            "%Float32ArrayPrototype%": ["Float32Array", "prototype"],
            "%Float64ArrayPrototype%": ["Float64Array", "prototype"],
            "%FunctionPrototype%": ["Function", "prototype"],
            "%Generator%": ["GeneratorFunction", "prototype"],
            "%GeneratorPrototype%": ["GeneratorFunction", "prototype", "prototype"],
            "%Int8ArrayPrototype%": ["Int8Array", "prototype"],
            "%Int16ArrayPrototype%": ["Int16Array", "prototype"],
            "%Int32ArrayPrototype%": ["Int32Array", "prototype"],
            "%JSONParse%": ["JSON", "parse"],
            "%JSONStringify%": ["JSON", "stringify"],
            "%MapPrototype%": ["Map", "prototype"],
            "%NumberPrototype%": ["Number", "prototype"],
            "%ObjectPrototype%": ["Object", "prototype"],
            "%ObjProto_toString%": ["Object", "prototype", "toString"],
            "%ObjProto_valueOf%": ["Object", "prototype", "valueOf"],
            "%PromisePrototype%": ["Promise", "prototype"],
            "%PromiseProto_then%": ["Promise", "prototype", "then"],
            "%Promise_all%": ["Promise", "all"],
            "%Promise_reject%": ["Promise", "reject"],
            "%Promise_resolve%": ["Promise", "resolve"],
            "%RangeErrorPrototype%": ["RangeError", "prototype"],
            "%ReferenceErrorPrototype%": ["ReferenceError", "prototype"],
            "%RegExpPrototype%": ["RegExp", "prototype"],
            "%SetPrototype%": ["Set", "prototype"],
            "%SharedArrayBufferPrototype%": ["SharedArrayBuffer", "prototype"],
            "%StringPrototype%": ["String", "prototype"],
            "%SymbolPrototype%": ["Symbol", "prototype"],
            "%SyntaxErrorPrototype%": ["SyntaxError", "prototype"],
            "%TypedArrayPrototype%": ["TypedArray", "prototype"],
            "%TypeErrorPrototype%": ["TypeError", "prototype"],
            "%Uint8ArrayPrototype%": ["Uint8Array", "prototype"],
            "%Uint8ClampedArrayPrototype%": ["Uint8ClampedArray", "prototype"],
            "%Uint16ArrayPrototype%": ["Uint16Array", "prototype"],
            "%Uint32ArrayPrototype%": ["Uint32Array", "prototype"],
            "%URIErrorPrototype%": ["URIError", "prototype"],
            "%WeakMapPrototype%": ["WeakMap", "prototype"],
            "%WeakSetPrototype%": ["WeakSet", "prototype"]
        },
        OzA = qzA(),
        EmA = Xw1(),
        k04 = OzA.call(LzA, Array.prototype.concat),
        b04 = OzA.call(R0Q, Array.prototype.splice),
        O0Q = OzA.call(LzA, String.prototype.replace),
        zmA = OzA.call(LzA, String.prototype.slice),
        f04 = OzA.call(LzA, RegExp.prototype.exec),
        h04 = /[^%.[\]]+|\[(?:(-?\d+(?:\.\d+)?)|(["'])((?:(?!\2)[^\\]|\\.)*?)\2)\]|(?=(?:\.|\[\])(?:\.|\[\]|%$))/g,
        g04 = /\\(\\)?/g,
        u04 = function(Q) {
            var B = zmA(Q, 0, 1),
                G = zmA(Q, -1);
            if (B === "%" && G !== "%") throw new l3A("invalid intrinsic syntax, expected closing `%`");
            else if (G === "%" && B !== "%") throw new l3A("invalid intrinsic syntax, expected opening `%`");
            var Z = [];
            return O0Q(Q, h04, function(Y, J, X, I) {
                Z[Z.length] = X ? O0Q(I, g04, "$1") : J || Y
            }), Z
        },
        m04 = function(Q, B) {
            var G = Q,
                Z;
            if (EmA(L0Q, G)) Z = L0Q[G], G = "%" + Z[0] + "%";
            if (EmA(Ke, G)) {
                var Y = Ke[G];
                if (Y === p3A) Y = v04(G);
                if (typeof Y > "u" && !B) throw new c3A("intrinsic " + Q + " exists, but is not available. Please file an issue!");
                return {
                    alias: Z,
                    name: G,
                    value: Y
                }
            }
            throw new l3A("intrinsic " + Q + " does not exist!")
        };
    _0Q.exports = function(Q, B) {
        if (typeof Q !== "string" || Q.length === 0) throw new c3A("intrinsic name must be a non-empty string");
        if (arguments.length > 1 && typeof B !== "boolean") throw new c3A('"allowMissing" argument must be a boolean');
        if (f04(/^%?[^%]*%?$/, Q) === null) throw new l3A("`%` may not be present anywhere but at the beginning and end of the intrinsic name");
        var G = u04(Q),
            Z = G.length > 0 ? G[0] : "",
            Y = m04("%" + Z + "%", B),
            J = Y.name,
            X = Y.value,
            I = !1,
            W = Y.alias;
        if (W) Z = W[0], b04(G, k04([0, 1], W));
        for (var K = 1, V = !0; K < G.length; K += 1) {
            var H = G[K],
                D = zmA(H, 0, 1),
                F = zmA(H, -1);
            if ((D === '"' || D === "'" || D === "`" || (F === '"' || F === "'" || F === "`")) && D !== F) throw new l3A("property names with quotes must have matching quotes");
            if (H === "constructor" || !V) I = !0;
            if (Z += "." + H, J = "%" + Z + "%", EmA(Ke, J)) X = Ke[J];
            else if (X != null) {
                if (!(H in X)) {
                    if (!B) throw new c3A("base intrinsic for " + Q + " exists, but the property is not available.");
                    return
                }
                if (NzA && K + 1 >= G.length) {
                    var E = NzA(X, H);
                    if (V = !!E, V && "get" in E && !("originalValue" in E.get)) X = E.get;
                    else X = X[H]
                } else V = EmA(X, H), X = X[H];
                if (V && !I) Ke[J] = X
            }
        }
        return X
    }
});
