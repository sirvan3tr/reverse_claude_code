var FcQ = U((C1G, DcQ) => {
    var {
        parseSetCookie: BV8
    } = VcQ(), {
        stringify: GV8
    } = Zg1(), {
        webidl: H5
    } = BF(), {
        Headers: ooA
    } = A1A();

    function ZV8(A) {
        H5.argumentLengthCheck(arguments, 1, "getCookies"), H5.brandCheck(A, ooA, {
            strict: !1
        });
        let Q = A.get("cookie"),
            B = {};
        if (!Q) return B;
        for (let G of Q.split(";")) {
            let [Z, ...Y] = G.split("=");
            B[Z.trim()] = Y.join("=")
        }
        return B
    }

    function YV8(A, Q, B) {
        H5.brandCheck(A, ooA, {
            strict: !1
        });
        let G = "deleteCookie";
        H5.argumentLengthCheck(arguments, 2, G), Q = H5.converters.DOMString(Q, G, "name"), B = H5.converters.DeleteCookieAttributes(B), HcQ(A, {
            name: Q,
            value: "",
            expires: new Date(0),
            ...B
        })
    }

    function JV8(A) {
        H5.argumentLengthCheck(arguments, 1, "getSetCookies"), H5.brandCheck(A, ooA, {
            strict: !1
        });
        let Q = A.getSetCookie();
        if (!Q) return [];
        return Q.map((B) => BV8(B))
    }

    function HcQ(A, Q) {
        H5.argumentLengthCheck(arguments, 2, "setCookie"), H5.brandCheck(A, ooA, {
            strict: !1
        }), Q = H5.converters.Cookie(Q);
        let B = GV8(Q);
        if (B) A.append("Set-Cookie", B)
    }
    H5.converters.DeleteCookieAttributes = H5.dictionaryConverter([{
        converter: H5.nullableConverter(H5.converters.DOMString),
        key: "path",
        defaultValue: () => null
    }, {
        converter: H5.nullableConverter(H5.converters.DOMString),
        key: "domain",
        defaultValue: () => null
    }]);
    H5.converters.Cookie = H5.dictionaryConverter([{
        converter: H5.converters.DOMString,
        key: "name"
    }, {
        converter: H5.converters.DOMString,
        key: "value"
    }, {
        converter: H5.nullableConverter((A) => {
            if (typeof A === "number") return H5.converters["unsigned long long"](A);
            return new Date(A)
        }),
        key: "expires",
        defaultValue: () => null
    }, {
        converter: H5.nullableConverter(H5.converters["long long"]),
        key: "maxAge",
        defaultValue: () => null
    }, {
        converter: H5.nullableConverter(H5.converters.DOMString),
        key: "domain",
        defaultValue: () => null
    }, {
        converter: H5.nullableConverter(H5.converters.DOMString),
        key: "path",
        defaultValue: () => null
    }, {
        converter: H5.nullableConverter(H5.converters.boolean),
        key: "secure",
        defaultValue: () => null
    }, {
        converter: H5.nullableConverter(H5.converters.boolean),
        key: "httpOnly",
        defaultValue: () => null
    }, {
        converter: H5.converters.USVString,
        key: "sameSite",
        allowedValues: ["Strict", "Lax", "None"]
    }, {
        converter: H5.sequenceConverter(H5.converters.DOMString),
        key: "unparsed",
        defaultValue: () => []
    }]);
    DcQ.exports = {
        getCookies: ZV8,
        deleteCookie: YV8,
        getSetCookies: JV8,
        setCookie: HcQ
    }
});
