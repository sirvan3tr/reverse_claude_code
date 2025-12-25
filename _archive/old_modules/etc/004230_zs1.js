var zs1 = U((CLG, qTB) => {
    var sJA = kv().Buffer,
        GR = LA("crypto"),
        FTB = CQ1(),
        DTB = LA("util"),
        eF3 = `"%s" is not a valid algorithm.
  Supported algorithms are:
  "HS256", "HS384", "HS512", "RS256", "RS384", "RS512", "PS256", "PS384", "PS512", "ES256", "ES384", "ES512" and "none".`,
        aOA = "secret must be a string or buffer",
        rJA = "key must be a string or a buffer",
        AE3 = "key must be a string, a buffer or an object",
        Fs1 = typeof GR.createPublicKey === "function";
    if (Fs1) rJA += " or a KeyObject", aOA += "or a KeyObject";

    function ETB(A) {
        if (sJA.isBuffer(A)) return;
        if (typeof A === "string") return;
        if (!Fs1) throw xT(rJA);
        if (typeof A !== "object") throw xT(rJA);
        if (typeof A.type !== "string") throw xT(rJA);
        if (typeof A.asymmetricKeyType !== "string") throw xT(rJA);
        if (typeof A.export !== "function") throw xT(rJA)
    }

    function zTB(A) {
        if (sJA.isBuffer(A)) return;
        if (typeof A === "string") return;
        if (typeof A === "object") return;
        throw xT(AE3)
    }

    function QE3(A) {
        if (sJA.isBuffer(A)) return;
        if (typeof A === "string") return A;
        if (!Fs1) throw xT(aOA);
        if (typeof A !== "object") throw xT(aOA);
        if (A.type !== "secret") throw xT(aOA);
        if (typeof A.export !== "function") throw xT(aOA)
    }

    function Es1(A) {
        return A.replace(/=/g, "").replace(/\+/g, "-").replace(/\//g, "_")
    }

    function CTB(A) {
        A = A.toString();
        var Q = 4 - A.length % 4;
        if (Q !== 4)
            for (var B = 0; B < Q; ++B) A += "=";
        return A.replace(/\-/g, "+").replace(/_/g, "/")
    }

    function xT(A) {
        var Q = [].slice.call(arguments, 1),
            B = DTB.format.bind(DTB, A).apply(null, Q);
        return TypeError(B)
    }

    function BE3(A) {
        return sJA.isBuffer(A) || typeof A === "string"
    }

    function oOA(A) {
        if (!BE3(A)) A = JSON.stringify(A);
        return A
    }

    function $TB(A) {
        return function(B, G) {
            QE3(G), B = oOA(B);
            var Z = GR.createHmac("sha" + A, G),
                Y = (Z.update(B), Z.digest("base64"));
            return Es1(Y)
        }
    }
    var Ds1, GE3 = "timingSafeEqual" in GR ? function(Q, B) {
        if (Q.byteLength !== B.byteLength) return !1;
        return GR.timingSafeEqual(Q, B)
    } : function(Q, B) {
        if (!Ds1) Ds1 = Hs1();
        return Ds1(Q, B)
    };

    function ZE3(A) {
        return function(B, G, Z) {
            var Y = $TB(A)(B, Z);
            return GE3(sJA.from(G), sJA.from(Y))
        }
    }

    function UTB(A) {
        return function(B, G) {
            zTB(G), B = oOA(B);
            var Z = GR.createSign("RSA-SHA" + A),
                Y = (Z.update(B), Z.sign(G, "base64"));
            return Es1(Y)
        }
    }

    function wTB(A) {
        return function(B, G, Z) {
            ETB(Z), B = oOA(B), G = CTB(G);
            var Y = GR.createVerify("RSA-SHA" + A);
            return Y.update(B), Y.verify(Z, G, "base64")
        }
    }

    function YE3(A) {
        return function(B, G) {
            zTB(G), B = oOA(B);
            var Z = GR.createSign("RSA-SHA" + A),
                Y = (Z.update(B), Z.sign({
                    key: G,
                    padding: GR.constants.RSA_PKCS1_PSS_PADDING,
                    saltLength: GR.constants.RSA_PSS_SALTLEN_DIGEST
                }, "base64"));
            return Es1(Y)
        }
    }

    function JE3(A) {
        return function(B, G, Z) {
            ETB(Z), B = oOA(B), G = CTB(G);
            var Y = GR.createVerify("RSA-SHA" + A);
            return Y.update(B), Y.verify({
                key: Z,
                padding: GR.constants.RSA_PKCS1_PSS_PADDING,
                saltLength: GR.constants.RSA_PSS_SALTLEN_DIGEST
            }, G, "base64")
        }
    }

    function XE3(A) {
        var Q = UTB(A);
        return function() {
            var G = Q.apply(null, arguments);
            return G = FTB.derToJose(G, "ES" + A), G
        }
    }

    function IE3(A) {
        var Q = wTB(A);
        return function(G, Z, Y) {
            Z = FTB.joseToDer(Z, "ES" + A).toString("base64");
            var J = Q(G, Z, Y);
            return J
        }
    }

    function WE3() {
        return function() {
            return ""
        }
    }

    function KE3() {
        return function(Q, B) {
            return B === ""
        }
    }
    qTB.exports = function(Q) {
        var B = {
                hs: $TB,
                rs: UTB,
                ps: YE3,
                es: XE3,
                none: WE3
            },
            G = {
                hs: ZE3,
                rs: wTB,
                ps: JE3,
                es: IE3,
                none: KE3
            },
            Z = Q.match(/^(RS|PS|ES|HS)(256|384|512)$|^(none)$/);
        if (!Z) throw xT(eF3, Q);
        var Y = (Z[1] || Z[3]).toLowerCase(),
            J = Z[2];
        return {
            sign: B[Y](J),
            verify: G[Y](J)
        }
    }
});
