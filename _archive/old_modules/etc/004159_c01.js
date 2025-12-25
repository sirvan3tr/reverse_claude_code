var c01 = U((aOB, oOB) => {
    function II3(A) {
        return typeof A === "object" && A !== null || typeof A === "function"
    }
    var dOB = Function.prototype.call.bind(Object.prototype.hasOwnProperty);

    function WI3(A, Q) {
        for (let B of Reflect.ownKeys(Q)) {
            let G = Reflect.getOwnPropertyDescriptor(Q, B);
            if (G && !Reflect.defineProperty(A, B, G)) throw TypeError(`Cannot redefine property: ${String(B)}`)
        }
    }

    function KI3(A, Q) {
        let B = lOB(A);
        return Object.defineProperties(Object.create(B["%Object.prototype%"]), Object.getOwnPropertyDescriptors(Q))
    }
    var pOB = Symbol("wrapper"),
        cOB = Symbol("impl"),
        gJA = Symbol("SameObject caches"),
        p01 = Symbol.for("[webidl2js] constructor registry"),
        VI3 = Object.getPrototypeOf(Object.getPrototypeOf(async function*() {}).prototype);

    function lOB(A) {
        if (dOB(A, p01)) return A[p01];
        let Q = Object.create(null);
        Q["%Object.prototype%"] = A.Object.prototype, Q["%IteratorPrototype%"] = Object.getPrototypeOf(Object.getPrototypeOf(new A.Array()[Symbol.iterator]()));
        try {
            Q["%AsyncIteratorPrototype%"] = Object.getPrototypeOf(Object.getPrototypeOf(A.eval("(async function* () {})").prototype))
        } catch {
            Q["%AsyncIteratorPrototype%"] = VI3
        }
        return A[p01] = Q, Q
    }

    function HI3(A, Q, B) {
        if (!A[gJA]) A[gJA] = Object.create(null);
        if (Q in A[gJA]) return A[gJA][Q];
        return A[gJA][Q] = B(), A[gJA][Q]
    }

    function iOB(A) {
        return A ? A[pOB] : null
    }

    function nOB(A) {
        return A ? A[cOB] : null
    }

    function DI3(A) {
        let Q = iOB(A);
        return Q ? Q : A
    }

    function FI3(A) {
        let Q = nOB(A);
        return Q ? Q : A
    }
    var EI3 = Symbol("internal");

    function zI3(A) {
        if (typeof A !== "string") return !1;
        let Q = A >>> 0;
        if (Q === 4294967295) return !1;
        let B = `${Q}`;
        if (A !== B) return !1;
        return !0
    }
    var CI3 = Object.getOwnPropertyDescriptor(ArrayBuffer.prototype, "byteLength").get;

    function $I3(A) {
        try {
            return CI3.call(A), !0
        } catch (Q) {
            return !1
        }
    }

    function UI3([A, Q], B) {
        let G;
        switch (B) {
            case "key":
                G = A;
                break;
            case "value":
                G = Q;
                break;
            case "key+value":
                G = [A, Q];
                break
        }
        return {
            value: G,
            done: !1
        }
    }
    var wI3 = Symbol("supports property index"),
        qI3 = Symbol("supported property indices"),
        NI3 = Symbol("supports property name"),
        LI3 = Symbol("supported property names"),
        OI3 = Symbol("indexed property get"),
        MI3 = Symbol("indexed property set new"),
        RI3 = Symbol("indexed property set existing"),
        _I3 = Symbol("named property get"),
        jI3 = Symbol("named property set new"),
        TI3 = Symbol("named property set existing"),
        PI3 = Symbol("named property delete"),
        SI3 = Symbol("async iterator get the next iteration result"),
        xI3 = Symbol("async iterator return steps"),
        yI3 = Symbol("async iterator initialization steps"),
        vI3 = Symbol("async iterator end of iteration");
    oOB.exports = aOB = {
        isObject: II3,
        hasOwn: dOB,
        define: WI3,
        newObjectInRealm: KI3,
        wrapperSymbol: pOB,
        implSymbol: cOB,
        getSameObject: HI3,
        ctorRegistrySymbol: p01,
        initCtorRegistry: lOB,
        wrapperForImpl: iOB,
        implForWrapper: nOB,
        tryWrapperForImpl: DI3,
        tryImplForWrapper: FI3,
        iterInternalSymbol: EI3,
        isArrayBuffer: $I3,
        isArrayIndexPropName: zI3,
        supportsPropertyIndex: wI3,
        supportedPropertyIndices: qI3,
        supportsPropertyName: NI3,
        supportedPropertyNames: LI3,
        indexedGet: OI3,
        indexedSetNew: MI3,
        indexedSetExisting: RI3,
        namedGet: _I3,
        namedSetNew: jI3,
        namedSetExisting: TI3,
        namedDelete: PI3,
        asyncIteratorNext: SI3,
        asyncIteratorReturn: xI3,
        asyncIteratorInit: yI3,
        asyncIteratorEOI: vI3,
        iteratorResult: UI3
    }
});
