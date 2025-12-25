var UP = U((v8Z, _92) => {
    var JJ = d8();
    U7();
    ea();
    var H2 = _92.exports = JJ.asn1 = JJ.asn1 || {};
    H2.Class = {
        UNIVERSAL: 0,
        APPLICATION: 64,
        CONTEXT_SPECIFIC: 128,
        PRIVATE: 192
    };
    H2.Type = {
        NONE: 0,
        BOOLEAN: 1,
        INTEGER: 2,
        BITSTRING: 3,
        OCTETSTRING: 4,
        NULL: 5,
        OID: 6,
        ODESC: 7,
        EXTERNAL: 8,
        REAL: 9,
        ENUMERATED: 10,
        EMBEDDED: 11,
        UTF8: 12,
        ROID: 13,
        SEQUENCE: 16,
        SET: 17,
        PRINTABLESTRING: 19,
        IA5STRING: 22,
        UTCTIME: 23,
        GENERALIZEDTIME: 24,
        BMPSTRING: 30
    };
    H2.create = function(A, Q, B, G, Z) {
        if (JJ.util.isArray(G)) {
            var Y = [];
            for (var J = 0; J < G.length; ++J)
                if (G[J] !== void 0) Y.push(G[J]);
            G = Y
        }
        var X = {
            tagClass: A,
            type: Q,
            constructed: B,
            composed: B || JJ.util.isArray(G),
            value: G
        };
        if (Z && "bitStringContents" in Z) X.bitStringContents = Z.bitStringContents, X.original = H2.copy(X);
        return X
    };
    H2.copy = function(A, Q) {
        var B;
        if (JJ.util.isArray(A)) {
            B = [];
            for (var G = 0; G < A.length; ++G) B.push(H2.copy(A[G], Q));
            return B
        }
        if (typeof A === "string") return A;
        if (B = {
                tagClass: A.tagClass,
                type: A.type,
                constructed: A.constructed,
                composed: A.composed,
                value: H2.copy(A.value, Q)
            }, Q && !Q.excludeBitStringContents) B.bitStringContents = A.bitStringContents;
        return B
    };
    H2.equals = function(A, Q, B) {
        if (JJ.util.isArray(A)) {
            if (!JJ.util.isArray(Q)) return !1;
            if (A.length !== Q.length) return !1;
            for (var G = 0; G < A.length; ++G)
                if (!H2.equals(A[G], Q[G])) return !1;
            return !0
        }
        if (typeof A !== typeof Q) return !1;
        if (typeof A === "string") return A === Q;
        var Z = A.tagClass === Q.tagClass && A.type === Q.type && A.constructed === Q.constructed && A.composed === Q.composed && H2.equals(A.value, Q.value);
        if (B && B.includeBitStringContents) Z = Z && A.bitStringContents === Q.bitStringContents;
        return Z
    };
    H2.getBerValueLength = function(A) {
        var Q = A.getByte();
        if (Q === 128) return;
        var B, G = Q & 128;
        if (!G) B = Q;
        else B = A.getInt((Q & 127) << 3);
        return B
    };

    function BPA(A, Q, B) {
        if (B > Q) {
            var G = Error("Too few bytes to parse DER.");
            throw G.available = A.length(), G.remaining = Q, G.requested = B, G
        }
    }
    var KB5 = function(A, Q) {
        var B = A.getByte();
        if (Q--, B === 128) return;
        var G, Z = B & 128;
        if (!Z) G = B;
        else {
            var Y = B & 127;
            BPA(A, Q, Y), G = A.getInt(Y << 3)
        }
        if (G < 0) throw Error("Negative length: " + G);
        return G
    };
    H2.fromDer = function(A, Q) {
        if (Q === void 0) Q = {
            strict: !0,
            parseAllBytes: !0,
            decodeBitStrings: !0
        };
        if (typeof Q === "boolean") Q = {
            strict: Q,
            parseAllBytes: !0,
            decodeBitStrings: !0
        };
        if (!("strict" in Q)) Q.strict = !0;
        if (!("parseAllBytes" in Q)) Q.parseAllBytes = !0;
        if (!("decodeBitStrings" in Q)) Q.decodeBitStrings = !0;
        if (typeof A === "string") A = JJ.util.createBuffer(A);
        var B = A.length(),
            G = B51(A, A.length(), 0, Q);
        if (Q.parseAllBytes && A.length() !== 0) {
            var Z = Error("Unparsed DER bytes remain after ASN.1 parsing.");
            throw Z.byteCount = B, Z.remaining = A.length(), Z
        }
        return G
    };

    function B51(A, Q, B, G) {
        var Z;
        BPA(A, Q, 2);
        var Y = A.getByte();
        Q--;
        var J = Y & 192,
            X = Y & 31;
        Z = A.length();
        var I = KB5(A, Q);
        if (Q -= Z - A.length(), I !== void 0 && I > Q) {
            if (G.strict) {
                var W = Error("Too few bytes to read ASN.1 value.");
                throw W.available = A.length(), W.remaining = Q, W.requested = I, W
            }
            I = Q
        }
        var K, V, H = (Y & 32) === 32;
        if (H)
            if (K = [], I === void 0)
                for (;;) {
                    if (BPA(A, Q, 2), A.bytes(2) === String.fromCharCode(0, 0)) {
                        A.getBytes(2), Q -= 2;
                        break
                    }
                    Z = A.length(), K.push(B51(A, Q, B + 1, G)), Q -= Z - A.length()
                } else
                    while (I > 0) Z = A.length(), K.push(B51(A, I, B + 1, G)), Q -= Z - A.length(), I -= Z - A.length();
        if (K === void 0 && J === H2.Class.UNIVERSAL && X === H2.Type.BITSTRING) V = A.bytes(I);
        if (K === void 0 && G.decodeBitStrings && J === H2.Class.UNIVERSAL && X === H2.Type.BITSTRING && I > 1) {
            var D = A.read,
                F = Q,
                E = 0;
            if (X === H2.Type.BITSTRING) BPA(A, Q, 1), E = A.getByte(), Q--;
            if (E === 0) try {
                Z = A.length();
                var z = {
                        strict: !0,
                        decodeBitStrings: !0
                    },
                    $ = B51(A, Q, B + 1, z),
                    L = Z - A.length();
                if (Q -= L, X == H2.Type.BITSTRING) L++;
                var N = $.tagClass;
                if (L === I && (N === H2.Class.UNIVERSAL || N === H2.Class.CONTEXT_SPECIFIC)) K = [$]
            } catch (R) {}
            if (K === void 0) A.read = D, Q = F
        }
        if (K === void 0) {
            if (I === void 0) {
                if (G.strict) throw Error("Non-constructed ASN.1 object of indefinite length.");
                I = Q
            }
            if (X === H2.Type.BMPSTRING) {
                K = "";
                for (; I > 0; I -= 2) BPA(A, Q, 2), K += String.fromCharCode(A.getInt16()), Q -= 2
            } else K = A.getBytes(I), Q -= I
        }
        var M = V === void 0 ? null : {
            bitStringContents: V
        };
        return H2.create(J, X, H, K, M)
    }
    H2.toDer = function(A) {
        var Q = JJ.util.createBuffer(),
            B = A.tagClass | A.type,
            G = JJ.util.createBuffer(),
            Z = !1;
        if ("bitStringContents" in A) {
            if (Z = !0, A.original) Z = H2.equals(A, A.original)
        }
        if (Z) G.putBytes(A.bitStringContents);
        else if (A.composed) {
            if (A.constructed) B |= 32;
            else G.putByte(0);
            for (var Y = 0; Y < A.value.length; ++Y)
                if (A.value[Y] !== void 0) G.putBuffer(H2.toDer(A.value[Y]))
        } else if (A.type === H2.Type.BMPSTRING)
            for (var Y = 0; Y < A.value.length; ++Y) G.putInt16(A.value.charCodeAt(Y));
        else if (A.type === H2.Type.INTEGER && A.value.length > 1 && (A.value.charCodeAt(0) === 0 && (A.value.charCodeAt(1) & 128) === 0 || A.value.charCodeAt(0) === 255 && (A.value.charCodeAt(1) & 128) === 128)) G.putBytes(A.value.substr(1));
        else G.putBytes(A.value);
        if (Q.putByte(B), G.length() <= 127) Q.putByte(G.length() & 127);
        else {
            var J = G.length(),
                X = "";
            do X += String.fromCharCode(J & 255), J = J >>> 8; while (J > 0);
            Q.putByte(X.length | 128);
            for (var Y = X.length - 1; Y >= 0; --Y) Q.putByte(X.charCodeAt(Y))
        }
        return Q.putBuffer(G), Q
    };
    H2.oidToDer = function(A) {
        var Q = A.split("."),
            B = JJ.util.createBuffer();
        B.putByte(40 * parseInt(Q[0], 10) + parseInt(Q[1], 10));
        var G, Z, Y, J;
        for (var X = 2; X < Q.length; ++X) {
            G = !0, Z = [], Y = parseInt(Q[X], 10);
            do {
                if (J = Y & 127, Y = Y >>> 7, !G) J |= 128;
                Z.push(J), G = !1
            } while (Y > 0);
            for (var I = Z.length - 1; I >= 0; --I) B.putByte(Z[I])
        }
        return B
    };
    H2.derToOid = function(A) {
        var Q;
        if (typeof A === "string") A = JJ.util.createBuffer(A);
        var B = A.getByte();
        Q = Math.floor(B / 40) + "." + B % 40;
        var G = 0;
        while (A.length() > 0)
            if (B = A.getByte(), G = G << 7, B & 128) G += B & 127;
            else Q += "." + (G + B), G = 0;
        return Q
    };
    H2.utcTimeToDate = function(A) {
        var Q = new Date,
            B = parseInt(A.substr(0, 2), 10);
        B = B >= 50 ? 1900 + B : 2000 + B;
        var G = parseInt(A.substr(2, 2), 10) - 1,
            Z = parseInt(A.substr(4, 2), 10),
            Y = parseInt(A.substr(6, 2), 10),
            J = parseInt(A.substr(8, 2), 10),
            X = 0;
        if (A.length > 11) {
            var I = A.charAt(10),
                W = 10;
            if (I !== "+" && I !== "-") X = parseInt(A.substr(10, 2), 10), W += 2
        }
        if (Q.setUTCFullYear(B, G, Z), Q.setUTCHours(Y, J, X, 0), W) {
            if (I = A.charAt(W), I === "+" || I === "-") {
                var K = parseInt(A.substr(W + 1, 2), 10),
                    V = parseInt(A.substr(W + 4, 2), 10),
                    H = K * 60 + V;
                if (H *= 60000, I === "+") Q.setTime(+Q - H);
                else Q.setTime(+Q + H)
            }
        }
        return Q
    };
    H2.generalizedTimeToDate = function(A) {
        var Q = new Date,
            B = parseInt(A.substr(0, 4), 10),
            G = parseInt(A.substr(4, 2), 10) - 1,
            Z = parseInt(A.substr(6, 2), 10),
            Y = parseInt(A.substr(8, 2), 10),
            J = parseInt(A.substr(10, 2), 10),
            X = parseInt(A.substr(12, 2), 10),
            I = 0,
            W = 0,
            K = !1;
        if (A.charAt(A.length - 1) === "Z") K = !0;
        var V = A.length - 5,
            H = A.charAt(V);
        if (H === "+" || H === "-") {
            var D = parseInt(A.substr(V + 1, 2), 10),
                F = parseInt(A.substr(V + 4, 2), 10);
            if (W = D * 60 + F, W *= 60000, H === "+") W *= -1;
            K = !0
        }
        if (A.charAt(14) === ".") I = parseFloat(A.substr(14), 10) * 1000;
        if (K) Q.setUTCFullYear(B, G, Z), Q.setUTCHours(Y, J, X, I), Q.setTime(+Q + W);
        else Q.setFullYear(B, G, Z), Q.setHours(Y, J, X, I);
        return Q
    };
    H2.dateToUtcTime = function(A) {
        if (typeof A === "string") return A;
        var Q = "",
            B = [];
        B.push(("" + A.getUTCFullYear()).substr(2)), B.push("" + (A.getUTCMonth() + 1)), B.push("" + A.getUTCDate()), B.push("" + A.getUTCHours()), B.push("" + A.getUTCMinutes()), B.push("" + A.getUTCSeconds());
        for (var G = 0; G < B.length; ++G) {
            if (B[G].length < 2) Q += "0";
            Q += B[G]
        }
        return Q += "Z", Q
    };
    H2.dateToGeneralizedTime = function(A) {
        if (typeof A === "string") return A;
        var Q = "",
            B = [];
        B.push("" + A.getUTCFullYear()), B.push("" + (A.getUTCMonth() + 1)), B.push("" + A.getUTCDate()), B.push("" + A.getUTCHours()), B.push("" + A.getUTCMinutes()), B.push("" + A.getUTCSeconds());
        for (var G = 0; G < B.length; ++G) {
            if (B[G].length < 2) Q += "0";
            Q += B[G]
        }
        return Q += "Z", Q
    };
    H2.integerToDer = function(A) {
        var Q = JJ.util.createBuffer();
        if (A >= -128 && A < 128) return Q.putSignedInt(A, 8);
        if (A >= -32768 && A < 32768) return Q.putSignedInt(A, 16);
        if (A >= -8388608 && A < 8388608) return Q.putSignedInt(A, 24);
        if (A >= -2147483648 && A < 2147483648) return Q.putSignedInt(A, 32);
        var B = Error("Integer too large; max is 32-bits.");
        throw B.integer = A, B
    };
    H2.derToInteger = function(A) {
        if (typeof A === "string") A = JJ.util.createBuffer(A);
        var Q = A.length() * 8;
        if (Q > 32) throw Error("Integer too large; max is 32-bits.");
        return A.getSignedInt(Q)
    };
    H2.validate = function(A, Q, B, G) {
        var Z = !1;
        if ((A.tagClass === Q.tagClass || typeof Q.tagClass > "u") && (A.type === Q.type || typeof Q.type > "u")) {
            if (A.constructed === Q.constructed || typeof Q.constructed > "u") {
                if (Z = !0, Q.value && JJ.util.isArray(Q.value)) {
                    var Y = 0;
                    for (var J = 0; Z && J < Q.value.length; ++J) {
                        if (Z = Q.value[J].optional || !1, A.value[Y]) {
                            if (Z = H2.validate(A.value[Y], Q.value[J], B, G), Z) ++Y;
                            else if (Q.value[J].optional) Z = !0
                        }
                        if (!Z && G) G.push("[" + Q.name + '] Tag class "' + Q.tagClass + '", type "' + Q.type + '" expected value length "' + Q.value.length + '", got "' + A.value.length + '"')
                    }
                }
                if (Z && B) {
                    if (Q.capture) B[Q.capture] = A.value;
                    if (Q.captureAsn1) B[Q.captureAsn1] = A;
                    if (Q.captureBitStringContents && "bitStringContents" in A) B[Q.captureBitStringContents] = A.bitStringContents;
                    if (Q.captureBitStringValue && "bitStringContents" in A) {
                        var X;
                        if (A.bitStringContents.length < 2) B[Q.captureBitStringValue] = "";
                        else {
                            var I = A.bitStringContents.charCodeAt(0);
                            if (I !== 0) throw Error("captureBitStringValue only supported for zero unused bits");
                            B[Q.captureBitStringValue] = A.bitStringContents.slice(1)
                        }
                    }
                }
            } else if (G) G.push("[" + Q.name + '] Expected constructed "' + Q.constructed + '", got "' + A.constructed + '"')
        } else if (G) {
            if (A.tagClass !== Q.tagClass) G.push("[" + Q.name + '] Expected tag class "' + Q.tagClass + '", got "' + A.tagClass + '"');
            if (A.type !== Q.type) G.push("[" + Q.name + '] Expected type "' + Q.type + '", got "' + A.type + '"')
        }
        return Z
    };
    var R92 = /[^\\u0000-\\u00ff]/;
    H2.prettyPrint = function(A, Q, B) {
        var G = "";
        if (Q = Q || 0, B = B || 2, Q > 0) G += `
`;
        var Z = "";
        for (var Y = 0; Y < Q * B; ++Y) Z += " ";
        switch (G += Z + "Tag: ", A.tagClass) {
            case H2.Class.UNIVERSAL:
                G += "Universal:";
                break;
            case H2.Class.APPLICATION:
                G += "Application:";
                break;
            case H2.Class.CONTEXT_SPECIFIC:
                G += "Context-Specific:";
                break;
            case H2.Class.PRIVATE:
                G += "Private:";
                break
        }
        if (A.tagClass === H2.Class.UNIVERSAL) switch (G += A.type, A.type) {
            case H2.Type.NONE:
                G += " (None)";
                break;
            case H2.Type.BOOLEAN:
                G += " (Boolean)";
                break;
            case H2.Type.INTEGER:
                G += " (Integer)";
                break;
            case H2.Type.BITSTRING:
                G += " (Bit string)";
                break;
            case H2.Type.OCTETSTRING:
                G += " (Octet string)";
                break;
            case H2.Type.NULL:
                G += " (Null)";
                break;
            case H2.Type.OID:
                G += " (Object Identifier)";
                break;
            case H2.Type.ODESC:
                G += " (Object Descriptor)";
                break;
            case H2.Type.EXTERNAL:
                G += " (External or Instance of)";
                break;
            case H2.Type.REAL:
                G += " (Real)";
                break;
            case H2.Type.ENUMERATED:
                G += " (Enumerated)";
                break;
            case H2.Type.EMBEDDED:
                G += " (Embedded PDV)";
                break;
            case H2.Type.UTF8:
                G += " (UTF8)";
                break;
            case H2.Type.ROID:
                G += " (Relative Object Identifier)";
                break;
            case H2.Type.SEQUENCE:
                G += " (Sequence)";
                break;
            case H2.Type.SET:
                G += " (Set)";
                break;
            case H2.Type.PRINTABLESTRING:
                G += " (Printable String)";
                break;
            case H2.Type.IA5String:
                G += " (IA5String (ASCII))";
                break;
            case H2.Type.UTCTIME:
                G += " (UTC time)";
                break;
            case H2.Type.GENERALIZEDTIME:
                G += " (Generalized time)";
                break;
            case H2.Type.BMPSTRING:
                G += " (BMP String)";
                break
        } else G += A.type;
        if (G += `
`, G += Z + "Constructed: " + A.constructed + `
`, A.composed) {
            var J = 0,
                X = "";
            for (var Y = 0; Y < A.value.length; ++Y)
                if (A.value[Y] !== void 0) {
                    if (J += 1, X += H2.prettyPrint(A.value[Y], Q + 1, B), Y + 1 < A.value.length) X += ","
                } G += Z + "Sub values: " + J + X
        } else {
            if (G += Z + "Value: ", A.type === H2.Type.OID) {
                var I = H2.derToOid(A.value);
                if (G += I, JJ.pki && JJ.pki.oids) {
                    if (I in JJ.pki.oids) G += " (" + JJ.pki.oids[I] + ") "
                }
            }
            if (A.type === H2.Type.INTEGER) try {
                G += H2.derToInteger(A.value)
            } catch (K) {
                G += "0x" + JJ.util.bytesToHex(A.value)
            } else if (A.type === H2.Type.BITSTRING) {
                if (A.value.length > 1) G += "0x" + JJ.util.bytesToHex(A.value.slice(1));
                else G += "(none)";
                if (A.value.length > 0) {
                    var W = A.value.charCodeAt(0);
                    if (W == 1) G += " (1 unused bit shown)";
                    else if (W > 1) G += " (" + W + " unused bits shown)"
                }
            } else if (A.type === H2.Type.OCTETSTRING) {
                if (!R92.test(A.value)) G += "(" + A.value + ") ";
                G += "0x" + JJ.util.bytesToHex(A.value)
            } else if (A.type === H2.Type.UTF8) try {
                    G += JJ.util.decodeUtf8(A.value)
                } catch (K) {
                    if (K.message === "URI malformed") G += "0x" + JJ.util.bytesToHex(A.value) + " (malformed UTF8)";
                    else throw K
                } else if (A.type === H2.Type.PRINTABLESTRING || A.type === H2.Type.IA5String) G += A.value;
                else if (R92.test(A.value)) G += "0x" + JJ.util.bytesToHex(A.value);
            else if (A.value.length === 0) G += "[null]";
            else G += A.value
        }
        return G
    }
});
