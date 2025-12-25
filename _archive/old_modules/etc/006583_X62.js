var X62 = U((I3Z, J62) => {
    var xF = d8();
    JPA();
    yR();
    LG0();
    U7();
    var A62 = o42(),
        N45 = A62.publicKeyValidator,
        L45 = A62.privateKeyValidator;
    if (typeof RG0 > "u") RG0 = xF.jsbn.BigInteger;
    var RG0, _G0 = xF.util.ByteBuffer,
        kw = typeof Buffer > "u" ? Uint8Array : Buffer;
    xF.pki = xF.pki || {};
    J62.exports = xF.pki.ed25519 = xF.ed25519 = xF.ed25519 || {};
    var B5 = xF.ed25519;
    B5.constants = {};
    B5.constants.PUBLIC_KEY_BYTE_LENGTH = 32;
    B5.constants.PRIVATE_KEY_BYTE_LENGTH = 64;
    B5.constants.SEED_BYTE_LENGTH = 32;
    B5.constants.SIGN_BYTE_LENGTH = 64;
    B5.constants.HASH_BYTE_LENGTH = 64;
    B5.generateKeyPair = function(A) {
        A = A || {};
        var Q = A.seed;
        if (Q === void 0) Q = xF.random.getBytesSync(B5.constants.SEED_BYTE_LENGTH);
        else if (typeof Q === "string") {
            if (Q.length !== B5.constants.SEED_BYTE_LENGTH) throw TypeError('"seed" must be ' + B5.constants.SEED_BYTE_LENGTH + " bytes in length.")
        } else if (!(Q instanceof Uint8Array)) throw TypeError('"seed" must be a node.js Buffer, Uint8Array, or a binary string.');
        Q = $m({
            message: Q,
            encoding: "binary"
        });
        var B = new kw(B5.constants.PUBLIC_KEY_BYTE_LENGTH),
            G = new kw(B5.constants.PRIVATE_KEY_BYTE_LENGTH);
        for (var Z = 0; Z < 32; ++Z) G[Z] = Q[Z];
        return _45(B, G), {
            publicKey: B,
            privateKey: G
        }
    };
    B5.privateKeyFromAsn1 = function(A) {
        var Q = {},
            B = [],
            G = xF.asn1.validate(A, L45, Q, B);
        if (!G) {
            var Z = Error("Invalid Key.");
            throw Z.errors = B, Z
        }
        var Y = xF.asn1.derToOid(Q.privateKeyOid),
            J = xF.oids.EdDSA25519;
        if (Y !== J) throw Error('Invalid OID "' + Y + '"; OID must be "' + J + '".');
        var X = Q.privateKey,
            I = $m({
                message: xF.asn1.fromDer(X).value,
                encoding: "binary"
            });
        return {
            privateKeyBytes: I
        }
    };
    B5.publicKeyFromAsn1 = function(A) {
        var Q = {},
            B = [],
            G = xF.asn1.validate(A, N45, Q, B);
        if (!G) {
            var Z = Error("Invalid Key.");
            throw Z.errors = B, Z
        }
        var Y = xF.asn1.derToOid(Q.publicKeyOid),
            J = xF.oids.EdDSA25519;
        if (Y !== J) throw Error('Invalid OID "' + Y + '"; OID must be "' + J + '".');
        var X = Q.ed25519PublicKey;
        if (X.length !== B5.constants.PUBLIC_KEY_BYTE_LENGTH) throw Error("Key length is invalid.");
        return $m({
            message: X,
            encoding: "binary"
        })
    };
    B5.publicKeyFromPrivateKey = function(A) {
        A = A || {};
        var Q = $m({
            message: A.privateKey,
            encoding: "binary"
        });
        if (Q.length !== B5.constants.PRIVATE_KEY_BYTE_LENGTH) throw TypeError('"options.privateKey" must have a byte length of ' + B5.constants.PRIVATE_KEY_BYTE_LENGTH);
        var B = new kw(B5.constants.PUBLIC_KEY_BYTE_LENGTH);
        for (var G = 0; G < B.length; ++G) B[G] = Q[32 + G];
        return B
    };
    B5.sign = function(A) {
        A = A || {};
        var Q = $m(A),
            B = $m({
                message: A.privateKey,
                encoding: "binary"
            });
        if (B.length === B5.constants.SEED_BYTE_LENGTH) {
            var G = B5.generateKeyPair({
                seed: B
            });
            B = G.privateKey
        } else if (B.length !== B5.constants.PRIVATE_KEY_BYTE_LENGTH) throw TypeError('"options.privateKey" must have a byte length of ' + B5.constants.SEED_BYTE_LENGTH + " or " + B5.constants.PRIVATE_KEY_BYTE_LENGTH);
        var Z = new kw(B5.constants.SIGN_BYTE_LENGTH + Q.length);
        j45(Z, Q, Q.length, B);
        var Y = new kw(B5.constants.SIGN_BYTE_LENGTH);
        for (var J = 0; J < Y.length; ++J) Y[J] = Z[J];
        return Y
    };
    B5.verify = function(A) {
        A = A || {};
        var Q = $m(A);
        if (A.signature === void 0) throw TypeError('"options.signature" must be a node.js Buffer, a Uint8Array, a forge ByteBuffer, or a binary string.');
        var B = $m({
            message: A.signature,
            encoding: "binary"
        });
        if (B.length !== B5.constants.SIGN_BYTE_LENGTH) throw TypeError('"options.signature" must have a byte length of ' + B5.constants.SIGN_BYTE_LENGTH);
        var G = $m({
            message: A.publicKey,
            encoding: "binary"
        });
        if (G.length !== B5.constants.PUBLIC_KEY_BYTE_LENGTH) throw TypeError('"options.publicKey" must have a byte length of ' + B5.constants.PUBLIC_KEY_BYTE_LENGTH);
        var Z = new kw(B5.constants.SIGN_BYTE_LENGTH + Q.length),
            Y = new kw(B5.constants.SIGN_BYTE_LENGTH + Q.length),
            J;
        for (J = 0; J < B5.constants.SIGN_BYTE_LENGTH; ++J) Z[J] = B[J];
        for (J = 0; J < Q.length; ++J) Z[J + B5.constants.SIGN_BYTE_LENGTH] = Q[J];
        return T45(Y, Z, Z.length, G) >= 0
    };

    function $m(A) {
        var Q = A.message;
        if (Q instanceof Uint8Array || Q instanceof kw) return Q;
        var B = A.encoding;
        if (Q === void 0)
            if (A.md) Q = A.md.digest().getBytes(), B = "binary";
            else throw TypeError('"options.message" or "options.md" not specified.');
        if (typeof Q === "string" && !B) throw TypeError('"options.encoding" must be "binary" or "utf8".');
        if (typeof Q === "string") {
            if (typeof Buffer < "u") return Buffer.from(Q, B);
            Q = new _G0(Q, B)
        } else if (!(Q instanceof _G0)) throw TypeError('"options.message" must be a node.js Buffer, a Uint8Array, a forge ByteBuffer, or a string with "options.encoding" specifying its encoding.');
        var G = new kw(Q.length());
        for (var Z = 0; Z < G.length; ++Z) G[Z] = Q.at(Z);
        return G
    }
    var jG0 = b4(),
        L51 = b4([1]),
        O45 = b4([30883, 4953, 19914, 30187, 55467, 16705, 2637, 112, 59544, 30585, 16505, 36039, 65139, 11119, 27886, 20995]),
        M45 = b4([61785, 9906, 39828, 60374, 45398, 33411, 5274, 224, 53552, 61171, 33010, 6542, 64743, 22239, 55772, 9222]),
        r42 = b4([54554, 36645, 11616, 51542, 42930, 38181, 51040, 26924, 56412, 64982, 57905, 49316, 21502, 52590, 14035, 8553]),
        s42 = b4([26200, 26214, 26214, 26214, 26214, 26214, 26214, 26214, 26214, 26214, 26214, 26214, 26214, 26214, 26214, 26214]),
        OG0 = new Float64Array([237, 211, 245, 92, 26, 99, 18, 88, 214, 156, 247, 162, 222, 249, 222, 20, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 0, 16]),
        R45 = b4([41136, 18958, 6951, 50414, 58488, 44335, 6150, 12099, 55207, 15867, 153, 11085, 57099, 20417, 9344, 11139]);

    function HPA(A, Q) {
        var B = xF.md.sha512.create(),
            G = new _G0(A);
        B.update(G.getBytes(Q), "binary");
        var Z = B.digest().getBytes();
        if (typeof Buffer < "u") return Buffer.from(Z, "binary");
        var Y = new kw(B5.constants.HASH_BYTE_LENGTH);
        for (var J = 0; J < 64; ++J) Y[J] = Z.charCodeAt(J);
        return Y
    }

    function _45(A, Q) {
        var B = [b4(), b4(), b4(), b4()],
            G, Z = HPA(Q, 32);
        Z[0] &= 248, Z[31] &= 127, Z[31] |= 64, xG0(B, Z), SG0(A, B);
        for (G = 0; G < 32; ++G) Q[G + 32] = A[G];
        return 0
    }

    function j45(A, Q, B, G) {
        var Z, Y, J = new Float64Array(64),
            X = [b4(), b4(), b4(), b4()],
            I = HPA(G, 32);
        I[0] &= 248, I[31] &= 127, I[31] |= 64;
        var W = B + 64;
        for (Z = 0; Z < B; ++Z) A[64 + Z] = Q[Z];
        for (Z = 0; Z < 32; ++Z) A[32 + Z] = I[32 + Z];
        var K = HPA(A.subarray(32), B + 32);
        TG0(K), xG0(X, K), SG0(A, X);
        for (Z = 32; Z < 64; ++Z) A[Z] = G[Z];
        var V = HPA(A, B + 64);
        TG0(V);
        for (Z = 32; Z < 64; ++Z) J[Z] = 0;
        for (Z = 0; Z < 32; ++Z) J[Z] = K[Z];
        for (Z = 0; Z < 32; ++Z)
            for (Y = 0; Y < 32; Y++) J[Z + Y] += V[Z] * I[Y];
        return Q62(A.subarray(32), J), W
    }

    function T45(A, Q, B, G) {
        var Z, Y, J = new kw(32),
            X = [b4(), b4(), b4(), b4()],
            I = [b4(), b4(), b4(), b4()];
        if (Y = -1, B < 64) return -1;
        if (P45(I, G)) return -1;
        for (Z = 0; Z < B; ++Z) A[Z] = Q[Z];
        for (Z = 0; Z < 32; ++Z) A[Z + 32] = G[Z];
        var W = HPA(A, B);
        if (TG0(W), Z62(X, I, W), xG0(I, Q.subarray(32)), PG0(X, I), SG0(J, X), B -= 64, B62(Q, 0, J, 0)) {
            for (Z = 0; Z < B; ++Z) A[Z] = 0;
            return -1
        }
        for (Z = 0; Z < B; ++Z) A[Z] = Q[Z + 64];
        return Y = B, Y
    }

    function Q62(A, Q) {
        var B, G, Z, Y;
        for (G = 63; G >= 32; --G) {
            B = 0;
            for (Z = G - 32, Y = G - 12; Z < Y; ++Z) Q[Z] += B - 16 * Q[G] * OG0[Z - (G - 32)], B = Q[Z] + 128 >> 8, Q[Z] -= B * 256;
            Q[Z] += B, Q[G] = 0
        }
        B = 0;
        for (Z = 0; Z < 32; ++Z) Q[Z] += B - (Q[31] >> 4) * OG0[Z], B = Q[Z] >> 8, Q[Z] &= 255;
        for (Z = 0; Z < 32; ++Z) Q[Z] -= B * OG0[Z];
        for (G = 0; G < 32; ++G) Q[G + 1] += Q[G] >> 8, A[G] = Q[G] & 255
    }

    function TG0(A) {
        var Q = new Float64Array(64);
        for (var B = 0; B < 64; ++B) Q[B] = A[B], A[B] = 0;
        Q62(A, Q)
    }

    function PG0(A, Q) {
        var B = b4(),
            G = b4(),
            Z = b4(),
            Y = b4(),
            J = b4(),
            X = b4(),
            I = b4(),
            W = b4(),
            K = b4();
        rWA(B, A[1], A[0]), rWA(K, Q[1], Q[0]), rZ(B, B, K), oWA(G, A[0], A[1]), oWA(K, Q[0], Q[1]), rZ(G, G, K), rZ(Z, A[3], Q[3]), rZ(Z, Z, M45), rZ(Y, A[2], Q[2]), oWA(Y, Y, Y), rWA(J, G, B), rWA(X, Y, Z), oWA(I, Y, Z), oWA(W, G, B), rZ(A[0], J, X), rZ(A[1], W, I), rZ(A[2], I, X), rZ(A[3], J, W)
    }

    function t42(A, Q, B) {
        for (var G = 0; G < 4; ++G) Y62(A[G], Q[G], B)
    }

    function SG0(A, Q) {
        var B = b4(),
            G = b4(),
            Z = b4();
        v45(Z, Q[2]), rZ(B, Q[0], Z), rZ(G, Q[1], Z), O51(A, G), A[31] ^= G62(B) << 7
    }

    function O51(A, Q) {
        var B, G, Z, Y = b4(),
            J = b4();
        for (B = 0; B < 16; ++B) J[B] = Q[B];
        MG0(J), MG0(J), MG0(J);
        for (G = 0; G < 2; ++G) {
            Y[0] = J[0] - 65517;
            for (B = 1; B < 15; ++B) Y[B] = J[B] - 65535 - (Y[B - 1] >> 16 & 1), Y[B - 1] &= 65535;
            Y[15] = J[15] - 32767 - (Y[14] >> 16 & 1), Z = Y[15] >> 16 & 1, Y[14] &= 65535, Y62(J, Y, 1 - Z)
        }
        for (B = 0; B < 16; B++) A[2 * B] = J[B] & 255, A[2 * B + 1] = J[B] >> 8
    }

    function P45(A, Q) {
        var B = b4(),
            G = b4(),
            Z = b4(),
            Y = b4(),
            J = b4(),
            X = b4(),
            I = b4();
        if (Jo(A[2], L51), S45(A[1], Q), V2A(Z, A[1]), rZ(Y, Z, O45), rWA(Z, Z, A[2]), oWA(Y, A[2], Y), V2A(J, Y), V2A(X, J), rZ(I, X, J), rZ(B, I, Z), rZ(B, B, Y), x45(B, B), rZ(B, B, Z), rZ(B, B, Y), rZ(B, B, Y), rZ(A[0], B, Y), V2A(G, A[0]), rZ(G, G, Y), e42(G, Z)) rZ(A[0], A[0], R45);
        if (V2A(G, A[0]), rZ(G, G, Y), e42(G, Z)) return -1;
        if (G62(A[0]) === Q[31] >> 7) rWA(A[0], jG0, A[0]);
        return rZ(A[3], A[0], A[1]), 0
    }

    function S45(A, Q) {
        var B;
        for (B = 0; B < 16; ++B) A[B] = Q[2 * B] + (Q[2 * B + 1] << 8);
        A[15] &= 32767
    }

    function x45(A, Q) {
        var B = b4(),
            G;
        for (G = 0; G < 16; ++G) B[G] = Q[G];
        for (G = 250; G >= 0; --G)
            if (V2A(B, B), G !== 1) rZ(B, B, Q);
        for (G = 0; G < 16; ++G) A[G] = B[G]
    }

    function e42(A, Q) {
        var B = new kw(32),
            G = new kw(32);
        return O51(B, A), O51(G, Q), B62(B, 0, G, 0)
    }

    function B62(A, Q, B, G) {
        return y45(A, Q, B, G, 32)
    }

    function y45(A, Q, B, G, Z) {
        var Y, J = 0;
        for (Y = 0; Y < Z; ++Y) J |= A[Q + Y] ^ B[G + Y];
        return (1 & J - 1 >>> 8) - 1
    }

    function G62(A) {
        var Q = new kw(32);
        return O51(Q, A), Q[0] & 1
    }

    function Z62(A, Q, B) {
        var G, Z;
        Jo(A[0], jG0), Jo(A[1], L51), Jo(A[2], L51), Jo(A[3], jG0);
        for (Z = 255; Z >= 0; --Z) G = B[Z / 8 | 0] >> (Z & 7) & 1, t42(A, Q, G), PG0(Q, A), PG0(A, A), t42(A, Q, G)
    }

    function xG0(A, Q) {
        var B = [b4(), b4(), b4(), b4()];
        Jo(B[0], r42), Jo(B[1], s42), Jo(B[2], L51), rZ(B[3], r42, s42), Z62(A, B, Q)
    }

    function Jo(A, Q) {
        var B;
        for (B = 0; B < 16; B++) A[B] = Q[B] | 0
    }

    function v45(A, Q) {
        var B = b4(),
            G;
        for (G = 0; G < 16; ++G) B[G] = Q[G];
        for (G = 253; G >= 0; --G)
            if (V2A(B, B), G !== 2 && G !== 4) rZ(B, B, Q);
        for (G = 0; G < 16; ++G) A[G] = B[G]
    }

    function MG0(A) {
        var Q, B, G = 1;
        for (Q = 0; Q < 16; ++Q) B = A[Q] + G + 65535, G = Math.floor(B / 65536), A[Q] = B - G * 65536;
        A[0] += G - 1 + 37 * (G - 1)
    }

    function Y62(A, Q, B) {
        var G, Z = ~(B - 1);
        for (var Y = 0; Y < 16; ++Y) G = Z & (A[Y] ^ Q[Y]), A[Y] ^= G, Q[Y] ^= G
    }

    function b4(A) {
        var Q, B = new Float64Array(16);
        if (A)
            for (Q = 0; Q < A.length; ++Q) B[Q] = A[Q];
        return B
    }

    function oWA(A, Q, B) {
        for (var G = 0; G < 16; ++G) A[G] = Q[G] + B[G]
    }

    function rWA(A, Q, B) {
        for (var G = 0; G < 16; ++G) A[G] = Q[G] - B[G]
    }

    function V2A(A, Q) {
        rZ(A, Q, Q)
    }

    function rZ(A, Q, B) {
        var G, Z, Y = 0,
            J = 0,
            X = 0,
            I = 0,
            W = 0,
            K = 0,
            V = 0,
            H = 0,
            D = 0,
            F = 0,
            E = 0,
            z = 0,
            $ = 0,
            L = 0,
            N = 0,
            M = 0,
            R = 0,
            j = 0,
            P = 0,
            b = 0,
            S = 0,
            u = 0,
            g = 0,
            s = 0,
            c = 0,
            v = 0,
            d = 0,
            e = 0,
            QA = 0,
            TA = 0,
            wA = 0,
            zA = B[0],
            SA = B[1],
            _A = B[2],
            YA = B[3],
            RA = B[4],
            EA = B[5],
            xA = B[6],
            DA = B[7],
            mA = B[8],
            AA = B[9],
            WA = B[10],
            qA = B[11],
            $A = B[12],
            KA = B[13],
            CA = B[14],
            kA = B[15];
        G = Q[0], Y += G * zA, J += G * SA, X += G * _A, I += G * YA, W += G * RA, K += G * EA, V += G * xA, H += G * DA, D += G * mA, F += G * AA, E += G * WA, z += G * qA, $ += G * $A, L += G * KA, N += G * CA, M += G * kA, G = Q[1], J += G * zA, X += G * SA, I += G * _A, W += G * YA, K += G * RA, V += G * EA, H += G * xA, D += G * DA, F += G * mA, E += G * AA, z += G * WA, $ += G * qA, L += G * $A, N += G * KA, M += G * CA, R += G * kA, G = Q[2], X += G * zA, I += G * SA, W += G * _A, K += G * YA, V += G * RA, H += G * EA, D += G * xA, F += G * DA, E += G * mA, z += G * AA, $ += G * WA, L += G * qA, N += G * $A, M += G * KA, R += G * CA, j += G * kA, G = Q[3], I += G * zA, W += G * SA, K += G * _A, V += G * YA, H += G * RA, D += G * EA, F += G * xA, E += G * DA, z += G * mA, $ += G * AA, L += G * WA, N += G * qA, M += G * $A, R += G * KA, j += G * CA, P += G * kA, G = Q[4], W += G * zA, K += G * SA, V += G * _A, H += G * YA, D += G * RA, F += G * EA, E += G * xA, z += G * DA, $ += G * mA, L += G * AA, N += G * WA, M += G * qA, R += G * $A, j += G * KA, P += G * CA, b += G * kA, G = Q[5], K += G * zA, V += G * SA, H += G * _A, D += G * YA, F += G * RA, E += G * EA, z += G * xA, $ += G * DA, L += G * mA, N += G * AA, M += G * WA, R += G * qA, j += G * $A, P += G * KA, b += G * CA, S += G * kA, G = Q[6], V += G * zA, H += G * SA, D += G * _A, F += G * YA, E += G * RA, z += G * EA, $ += G * xA, L += G * DA, N += G * mA, M += G * AA, R += G * WA, j += G * qA, P += G * $A, b += G * KA, S += G * CA, u += G * kA, G = Q[7], H += G * zA, D += G * SA, F += G * _A, E += G * YA, z += G * RA, $ += G * EA, L += G * xA, N += G * DA, M += G * mA, R += G * AA, j += G * WA, P += G * qA, b += G * $A, S += G * KA, u += G * CA, g += G * kA, G = Q[8], D += G * zA, F += G * SA, E += G * _A, z += G * YA, $ += G * RA, L += G * EA, N += G * xA, M += G * DA, R += G * mA, j += G * AA, P += G * WA, b += G * qA, S += G * $A, u += G * KA, g += G * CA, s += G * kA, G = Q[9], F += G * zA, E += G * SA, z += G * _A, $ += G * YA, L += G * RA, N += G * EA, M += G * xA, R += G * DA, j += G * mA, P += G * AA, b += G * WA, S += G * qA, u += G * $A, g += G * KA, s += G * CA, c += G * kA, G = Q[10], E += G * zA, z += G * SA, $ += G * _A, L += G * YA, N += G * RA, M += G * EA, R += G * xA, j += G * DA, P += G * mA, b += G * AA, S += G * WA, u += G * qA, g += G * $A, s += G * KA, c += G * CA, v += G * kA, G = Q[11], z += G * zA, $ += G * SA, L += G * _A, N += G * YA, M += G * RA, R += G * EA, j += G * xA, P += G * DA, b += G * mA, S += G * AA, u += G * WA, g += G * qA, s += G * $A, c += G * KA, v += G * CA, d += G * kA, G = Q[12], $ += G * zA, L += G * SA, N += G * _A, M += G * YA, R += G * RA, j += G * EA, P += G * xA, b += G * DA, S += G * mA, u += G * AA, g += G * WA, s += G * qA, c += G * $A, v += G * KA, d += G * CA, e += G * kA, G = Q[13], L += G * zA, N += G * SA, M += G * _A, R += G * YA, j += G * RA, P += G * EA, b += G * xA, S += G * DA, u += G * mA, g += G * AA, s += G * WA, c += G * qA, v += G * $A, d += G * KA, e += G * CA, QA += G * kA, G = Q[14], N += G * zA, M += G * SA, R += G * _A, j += G * YA, P += G * RA, b += G * EA, S += G * xA, u += G * DA, g += G * mA, s += G * AA, c += G * WA, v += G * qA, d += G * $A, e += G * KA, QA += G * CA, TA += G * kA, G = Q[15], M += G * zA, R += G * SA, j += G * _A, P += G * YA, b += G * RA, S += G * EA, u += G * xA, g += G * DA, s += G * mA, c += G * AA, v += G * WA, d += G * qA, e += G * $A, QA += G * KA, TA += G * CA, wA += G * kA, Y += 38 * R, J += 38 * j, X += 38 * P, I += 38 * b, W += 38 * S, K += 38 * u, V += 38 * g, H += 38 * s, D += 38 * c, F += 38 * v, E += 38 * d, z += 38 * e, $ += 38 * QA, L += 38 * TA, N += 38 * wA, Z = 1, G = Y + Z + 65535, Z = Math.floor(G / 65536), Y = G - Z * 65536, G = J + Z + 65535, Z = Math.floor(G / 65536), J = G - Z * 65536, G = X + Z + 65535, Z = Math.floor(G / 65536), X = G - Z * 65536, G = I + Z + 65535, Z = Math.floor(G / 65536), I = G - Z * 65536, G = W + Z + 65535, Z = Math.floor(G / 65536), W = G - Z * 65536, G = K + Z + 65535, Z = Math.floor(G / 65536), K = G - Z * 65536, G = V + Z + 65535, Z = Math.floor(G / 65536), V = G - Z * 65536, G = H + Z + 65535, Z = Math.floor(G / 65536), H = G - Z * 65536, G = D + Z + 65535, Z = Math.floor(G / 65536), D = G - Z * 65536, G = F + Z + 65535, Z = Math.floor(G / 65536), F = G - Z * 65536, G = E + Z + 65535, Z = Math.floor(G / 65536), E = G - Z * 65536, G = z + Z + 65535, Z = Math.floor(G / 65536), z = G - Z * 65536, G = $ + Z + 65535, Z = Math.floor(G / 65536), $ = G - Z * 65536, G = L + Z + 65535, Z = Math.floor(G / 65536), L = G - Z * 65536, G = N + Z + 65535, Z = Math.floor(G / 65536), N = G - Z * 65536, G = M + Z + 65535, Z = Math.floor(G / 65536), M = G - Z * 65536, Y += Z - 1 + 37 * (Z - 1), Z = 1, G = Y + Z + 65535, Z = Math.floor(G / 65536), Y = G - Z * 65536, G = J + Z + 65535, Z = Math.floor(G / 65536), J = G - Z * 65536, G = X + Z + 65535, Z = Math.floor(G / 65536), X = G - Z * 65536, G = I + Z + 65535, Z = Math.floor(G / 65536), I = G - Z * 65536, G = W + Z + 65535, Z = Math.floor(G / 65536), W = G - Z * 65536, G = K + Z + 65535, Z = Math.floor(G / 65536), K = G - Z * 65536, G = V + Z + 65535, Z = Math.floor(G / 65536), V = G - Z * 65536, G = H + Z + 65535, Z = Math.floor(G / 65536), H = G - Z * 65536, G = D + Z + 65535, Z = Math.floor(G / 65536), D = G - Z * 65536, G = F + Z + 65535, Z = Math.floor(G / 65536), F = G - Z * 65536, G = E + Z + 65535, Z = Math.floor(G / 65536), E = G - Z * 65536, G = z + Z + 65535, Z = Math.floor(G / 65536), z = G - Z * 65536, G = $ + Z + 65535, Z = Math.floor(G / 65536), $ = G - Z * 65536, G = L + Z + 65535, Z = Math.floor(G / 65536), L = G - Z * 65536, G = N + Z + 65535, Z = Math.floor(G / 65536), N = G - Z * 65536, G = M + Z + 65535, Z = Math.floor(G / 65536), M = G - Z * 65536, Y += Z - 1 + 37 * (Z - 1), A[0] = Y, A[1] = J, A[2] = X, A[3] = I, A[4] = W, A[5] = K, A[6] = V, A[7] = H, A[8] = D, A[9] = F, A[10] = E, A[11] = z, A[12] = $, A[13] = L, A[14] = N, A[15] = M
    }
});
