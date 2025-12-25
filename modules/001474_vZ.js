var vZ = O(() => {
    ({
        toString: PA4
    } = Object.prototype), {
        getPrototypeOf: lU1
    } = Object, JmA = ((A) => (Q) => {
        let B = PA4.call(Q);
        return A[B] || (A[B] = B.slice(8, -1).toLowerCase())
    })(Object.create(null)), {
        isArray: u3A
    } = Array, UzA = XmA("undefined");
    RAQ = Kj("ArrayBuffer");
    yA4 = XmA("string"), pq = XmA("function"), _AQ = XmA("number"), kA4 = Kj("Date"), bA4 = Kj("File"), fA4 = Kj("Blob"), hA4 = Kj("FileList"), mA4 = Kj("URLSearchParams"), [dA4, pA4, cA4, lA4] = ["ReadableStream", "Request", "Response", "Headers"].map(Kj);
    We = (() => {
        if (typeof globalThis < "u") return globalThis;
        return typeof self < "u" ? self : typeof window < "u" ? window : global
    })();
    eA4 = ((A) => {
        return (Q) => {
            return A && Q instanceof A
        }
    })(typeof Uint8Array < "u" && lU1(Uint8Array)), B14 = Kj("HTMLFormElement"), MAQ = (({
        hasOwnProperty: A
    }) => (Q, B) => A.call(Q, B))(Object.prototype), Z14 = Kj("RegExp");
    V14 = Kj("AsyncFunction"), SAQ = ((A, Q) => {
        if (A) return setImmediate;
        return Q ? ((B, G) => {
            return We.addEventListener("message", ({
                source: Z,
                data: Y
            }) => {
                if (Z === We && Y === B) G.length && G.shift()()
            }, !1), (Z) => {
                G.push(Z), We.postMessage(B, "*")
            }
        })(`axios@${Math.random()}`, []) : (B) => setTimeout(B)
    })(typeof setImmediate === "function", pq(We.postMessage)), D14 = typeof queueMicrotask < "u" ? queueMicrotask.bind(We) : typeof process < "u" && process.nextTick || SAQ, o1 = {
        isArray: u3A,
        isArrayBuffer: RAQ,
        isBuffer: SA4,
        isFormData: uA4,
        isArrayBufferView: xA4,
        isString: yA4,
        isNumber: _AQ,
        isBoolean: vA4,
        isObject: ImA,
        isPlainObject: YmA,
        isReadableStream: dA4,
        isRequest: pA4,
        isResponse: cA4,
        isHeaders: lA4,
        isUndefined: UzA,
        isDate: kA4,
        isFile: bA4,
        isBlob: fA4,
        isRegExp: Z14,
        isFunction: pq,
        isStream: gA4,
        isURLSearchParams: mA4,
        isTypedArray: eA4,
        isFileList: hA4,
        forEach: wzA,
        merge: cU1,
        extend: nA4,
        trim: iA4,
        stripBOM: aA4,
        inherits: oA4,
        toFlatObject: rA4,
        kindOf: JmA,
        kindOfTest: Kj,
        endsWith: sA4,
        toArray: tA4,
        forEachEntry: A14,
        matchAll: Q14,
        isHTMLForm: B14,
        hasOwnProperty: MAQ,
        hasOwnProp: MAQ,
        reduceDescriptors: PAQ,
        freezeMethods: Y14,
        toObjectSet: J14,
        toCamelCase: G14,
        noop: X14,
        toFiniteNumber: I14,
        findKey: jAQ,
        global: We,
        isContextDefined: TAQ,
        isSpecCompliantForm: W14,
        toJSONObject: K14,
        isAsyncFn: V14,
        isThenable: H14,
        setImmediate: SAQ,
        asap: D14
    }
});

