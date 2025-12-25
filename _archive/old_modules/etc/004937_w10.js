var w10 = U((bfG, dbB) => {
    var cXA = kv().Buffer,
        KR = LA("crypto"),
        kbB = CQ1(),
        vbB = LA("util"),
        DN3 = `"%s" is not a valid algorithm.
  Supported algorithms are:
  "HS256", "HS384", "HS512", "RS256", "RS384", "RS512", "PS256", "PS384", "PS512", "ES256", "ES384", "ES512" and "none".`,
        hRA = "secret must be a string or buffer",
        pXA = "key must be a string or a buffer",
        FN3 = "key must be a string, a buffer or an object",
        $10 = typeof KR.createPublicKey === "function";
    if ($10) pXA += " or a KeyObject", hRA += "or a KeyObject";

    function bbB(A) {
        if (cXA.isBuffer(A)) return;
        if (typeof A === "string") return;
        if (!$10) throw pT(pXA);
        if (typeof A !== "object") throw pT(pXA);
        if (typeof A.type !== "string") throw pT(pXA);
        if (typeof A.asymmetricKeyType !== "string") throw pT(pXA);
        if (typeof A.export !== "function") throw pT(pXA)
    }

    function fbB(A) {
        if (cXA.isBuffer(A)) return;
        if (typeof A === "string") return;
        if (typeof A === "object") return;
        throw pT(FN3)
    }

    function EN3(A) {
        if (cXA.isBuffer(A)) return;
        if (typeof A === "string") return A;
        if (!$10) throw pT(hRA);
        if (typeof A !== "object") throw pT(hRA);
        if (A.type !== "secret") throw pT(hRA);
        if (typeof A.export !== "function") throw pT(hRA)
    }

    function U10(A) {
        return A.replace(/=/g, "").replace(/\+/g, "-").replace(/\//g, "_")
    }

    function hbB(A) {
        A = A.toString();
        var Q = 4 - A.length % 4;
        if (Q !== 4)
            for (var B = 0; B < Q; ++B) A += "=";
        return A.replace(/\-/g, "+").replace(/_/g, "/")
    }

    function pT(A) {
        var Q = [].slice.call(arguments, 1),
            B = vbB.format.bind(vbB, A).apply(null, Q);
        return TypeError(B)
    }

    function zN3(A) {
        return cXA.isBuffer(A) || typeof A === "string"
    }

    function gRA(A) {
        if (!zN3(A)) A = JSON.stringify(A);
        return A
    }

    function gbB(A) {
        return function(B, G) {
            EN3(G), B = gRA(B);
            var Z = KR.createHmac("sha" + A, G),
                Y = (Z.update(B), Z.digest("base64"));
            return U10(Y)
        }
    }
    var C10, CN3 = "timingSafeEqual" in KR ? function(Q, B) {
        if (Q.byteLength !== B.byteLength) return !1;
        return KR.timingSafeEqual(Q, B)
    } : function(Q, B) {
        if (!C10) C10 = Hs1();
        return C10(Q, B)
    };

    function $N3(A) {
        return function(B, G, Z) {
            var Y = gbB(A)(B, Z);
            return CN3(cXA.from(G), cXA.from(Y))
        }
    }

    function ubB(A) {
        return function(B, G) {
            fbB(G), B = gRA(B);
            var Z = KR.createSign("RSA-SHA" + A),
                Y = (Z.update(B), Z.sign(G, "base64"));
            return U10(Y)
        }
    }

    function mbB(A) {
        return function(B, G, Z) {
            bbB(Z), B = gRA(B), G = hbB(G);
            var Y = KR.createVerify("RSA-SHA" + A);
            return Y.update(B), Y.verify(Z, G, "base64")
        }
    }

    function UN3(A) {
        return function(B, G) {
            fbB(G), B = gRA(B);
            var Z = KR.createSign("RSA-SHA" + A),
                Y = (Z.update(B), Z.sign({
                    key: G,
                    padding: KR.constants.RSA_PKCS1_PSS_PADDING,
                    saltLength: KR.constants.RSA_PSS_SALTLEN_DIGEST
                }, "base64"));
            return U10(Y)
        }
    }

    function wN3(A) {
        return function(B, G, Z) {
            bbB(Z), B = gRA(B), G = hbB(G);
            var Y = KR.createVerify("RSA-SHA" + A);
            return Y.update(B), Y.verify({
                key: Z,
                padding: KR.constants.RSA_PKCS1_PSS_PADDING,
                saltLength: KR.constants.RSA_PSS_SALTLEN_DIGEST
            }, G, "base64")
        }
    }

    function qN3(A) {
        var Q = ubB(A);
        return function() {
            var G = Q.apply(null, arguments);
            return G = kbB.derToJose(G, "ES" + A), G
        }
    }

    function NN3(A) {
        var Q = mbB(A);
        return function(G, Z, Y) {
            Z = kbB.joseToDer(Z, "ES" + A).toString("base64");
            var J = Q(G, Z, Y);
            return J
        }
    }

    function LN3() {
        return function() {
            return ""
        }
    }

    function ON3() {
        return function(Q, B) {
            return B === ""
        }
    }
    dbB.exports = function(Q) {
        var B = {
                hs: gbB,
                rs: ubB,
                ps: UN3,
                es: qN3,
                none: LN3
            },
            G = {
                hs: $N3,
                rs: mbB,
                ps: wN3,
                es: NN3,
                none: ON3
            },
            Z = Q.match(/^(RS|PS|ES|HS)(256|384|512)$|^(none)$/i);
        if (!Z) throw pT(DN3, Q);
        var Y = (Z[1] || Z[3]).toLowerCase(),
            J = Z[2];
        return {
            sign: B[Y](J),
            verify: G[Y](J)
        }
    }
});
