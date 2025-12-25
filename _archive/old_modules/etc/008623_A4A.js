var A4A = U((VnZ, Hu2) => {
    Hu2.exports = {
        copy: Si5,
        checkDataType: JC0,
        checkDataTypes: xi5,
        coerceToTypes: yi5,
        toHash: IC0,
        getProperty: WC0,
        escapeQuotes: KC0,
        equal: Ua(),
        ucs2length: Wu2(),
        varOccurences: bi5,
        varReplace: fi5,
        schemaHasRules: hi5,
        schemaHasRulesExcept: gi5,
        schemaUnknownRules: ui5,
        toQuotedString: XC0,
        getPathExpr: mi5,
        getPath: di5,
        getData: li5,
        unescapeFragment: ii5,
        unescapeJsonPointer: HC0,
        escapeFragment: ni5,
        escapeJsonPointer: VC0
    };

    function Si5(A, Q) {
        Q = Q || {};
        for (var B in A) Q[B] = A[B];
        return Q
    }

    function JC0(A, Q, B, G) {
        var Z = G ? " !== " : " === ",
            Y = G ? " || " : " && ",
            J = G ? "!" : "",
            X = G ? "" : "!";
        switch (A) {
            case "null":
                return Q + Z + "null";
            case "array":
                return J + "Array.isArray(" + Q + ")";
            case "object":
                return "(" + J + Q + Y + "typeof " + Q + Z + '"object"' + Y + X + "Array.isArray(" + Q + "))";
            case "integer":
                return "(typeof " + Q + Z + '"number"' + Y + X + "(" + Q + " % 1)" + Y + Q + Z + Q + (B ? Y + J + "isFinite(" + Q + ")" : "") + ")";
            case "number":
                return "(typeof " + Q + Z + '"' + A + '"' + (B ? Y + J + "isFinite(" + Q + ")" : "") + ")";
            default:
                return "typeof " + Q + Z + '"' + A + '"'
        }
    }

    function xi5(A, Q, B) {
        switch (A.length) {
            case 1:
                return JC0(A[0], Q, B, !0);
            default:
                var G = "",
                    Z = IC0(A);
                if (Z.array && Z.object) G = Z.null ? "(" : "(!" + Q + " || ", G += "typeof " + Q + ' !== "object")', delete Z.null, delete Z.array, delete Z.object;
                if (Z.number) delete Z.integer;
                for (var Y in Z) G += (G ? " && " : "") + JC0(Y, Q, B, !0);
                return G
        }
    }
    var Ku2 = IC0(["string", "number", "integer", "boolean", "null"]);

    function yi5(A, Q) {
        if (Array.isArray(Q)) {
            var B = [];
            for (var G = 0; G < Q.length; G++) {
                var Z = Q[G];
                if (Ku2[Z]) B[B.length] = Z;
                else if (A === "array" && Z === "array") B[B.length] = Z
            }
            if (B.length) return B
        } else if (Ku2[Q]) return [Q];
        else if (A === "array" && Q === "array") return ["array"]
    }

    function IC0(A) {
        var Q = {};
        for (var B = 0; B < A.length; B++) Q[A[B]] = !0;
        return Q
    }
    var vi5 = /^[a-z$_][a-z$_0-9]*$/i,
        ki5 = /'|\\/g;

    function WC0(A) {
        return typeof A == "number" ? "[" + A + "]" : vi5.test(A) ? "." + A : "['" + KC0(A) + "']"
    }

    function KC0(A) {
        return A.replace(ki5, "\\$&").replace(/\n/g, "\\n").replace(/\r/g, "\\r").replace(/\f/g, "\\f").replace(/\t/g, "\\t")
    }

    function bi5(A, Q) {
        Q += "[^0-9]";
        var B = A.match(new RegExp(Q, "g"));
        return B ? B.length : 0
    }

    function fi5(A, Q, B) {
        return Q += "([^0-9])", B = B.replace(/\$/g, "$$$$"), A.replace(new RegExp(Q, "g"), B + "$1")
    }

    function hi5(A, Q) {
        if (typeof A == "boolean") return !A;
        for (var B in A)
            if (Q[B]) return !0
    }

    function gi5(A, Q, B) {
        if (typeof A == "boolean") return !A && B != "not";
        for (var G in A)
            if (G != B && Q[G]) return !0
    }

    function ui5(A, Q) {
        if (typeof A == "boolean") return;
        for (var B in A)
            if (!Q[B]) return B
    }

    function XC0(A) {
        return "'" + KC0(A) + "'"
    }

    function mi5(A, Q, B, G) {
        var Z = B ? "'/' + " + Q + (G ? "" : ".replace(/~/g, '~0').replace(/\\//g, '~1')") : G ? "'[' + " + Q + " + ']'" : "'[\\'' + " + Q + " + '\\']'";
        return Vu2(A, Z)
    }

    function di5(A, Q, B) {
        var G = B ? XC0("/" + VC0(Q)) : XC0(WC0(Q));
        return Vu2(A, G)
    }
    var pi5 = /^\/(?:[^~]|~0|~1)*$/,
        ci5 = /^([0-9]+)(#|\/(?:[^~]|~0|~1)*)?$/;

    function li5(A, Q, B) {
        var G, Z, Y, J;
        if (A === "") return "rootData";
        if (A[0] == "/") {
            if (!pi5.test(A)) throw Error("Invalid JSON-pointer: " + A);
            Z = A, Y = "rootData"
        } else {
            if (J = A.match(ci5), !J) throw Error("Invalid JSON-pointer: " + A);
            if (G = +J[1], Z = J[2], Z == "#") {
                if (G >= Q) throw Error("Cannot access property/index " + G + " levels up, current level is " + Q);
                return B[Q - G]
            }
            if (G > Q) throw Error("Cannot access data " + G + " levels up, current level is " + Q);
            if (Y = "data" + (Q - G || ""), !Z) return Y
        }
        var X = Y,
            I = Z.split("/");
        for (var W = 0; W < I.length; W++) {
            var K = I[W];
            if (K) Y += WC0(HC0(K)), X += " && " + Y
        }
        return X
    }

    function Vu2(A, Q) {
        if (A == '""') return Q;
        return (A + " + " + Q).replace(/([^\\])' \+ '/g, "$1")
    }

    function ii5(A) {
        return HC0(decodeURIComponent(A))
    }

    function ni5(A) {
        return encodeURIComponent(VC0(A))
    }

    function VC0(A) {
        return A.replace(/~/g, "~0").replace(/\//g, "~1")
    }

    function HC0(A) {
        return A.replace(/~1/g, "/").replace(/~0/g, "~")
    }
});
