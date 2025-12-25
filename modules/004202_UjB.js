var UjB = U((CjB) => {
    Object.defineProperty(CjB, "__esModule", {
        value: !0
    });
    CjB.BrowserCrypto = void 0;
    var iJA = sr1(),
        QF3 = nJA();
    class HQ1 {
        constructor() {
            if (typeof window > "u" || window.crypto === void 0 || window.crypto.subtle === void 0) throw Error("SubtleCrypto not found. Make sure it's an https:// website.")
        }
        async sha256DigestBase64(A) {
            let Q = new TextEncoder().encode(A),
                B = await window.crypto.subtle.digest("SHA-256", Q);
            return iJA.fromByteArray(new Uint8Array(B))
        }
        randomBytesBase64(A) {
            let Q = new Uint8Array(A);
            return window.crypto.getRandomValues(Q), iJA.fromByteArray(Q)
        }
        static padBase64(A) {
            while (A.length % 4 !== 0) A += "=";
            return A
        }
        async verify(A, Q, B) {
            let G = {
                    name: "RSASSA-PKCS1-v1_5",
                    hash: {
                        name: "SHA-256"
                    }
                },
                Z = new TextEncoder().encode(Q),
                Y = iJA.toByteArray(HQ1.padBase64(B)),
                J = await window.crypto.subtle.importKey("jwk", A, G, !0, ["verify"]);
            return await window.crypto.subtle.verify(G, J, Y, Z)
        }
        async sign(A, Q) {
            let B = {
                    name: "RSASSA-PKCS1-v1_5",
                    hash: {
                        name: "SHA-256"
                    }
                },
                G = new TextEncoder().encode(Q),
                Z = await window.crypto.subtle.importKey("jwk", A, B, !0, ["sign"]),
                Y = await window.crypto.subtle.sign(B, Z, G);
            return iJA.fromByteArray(new Uint8Array(Y))
        }
        decodeBase64StringUtf8(A) {
            let Q = iJA.toByteArray(HQ1.padBase64(A));
            return new TextDecoder().decode(Q)
        }
        encodeBase64StringUtf8(A) {
            let Q = new TextEncoder().encode(A);
            return iJA.fromByteArray(Q)
        }
        async sha256DigestHex(A) {
            let Q = new TextEncoder().encode(A),
                B = await window.crypto.subtle.digest("SHA-256", Q);
            return (0, QF3.fromArrayBufferToHex)(B)
        }
        async signWithHmacSha256(A, Q) {
            let B = typeof A === "string" ? A : String.fromCharCode(...new Uint16Array(A)),
                G = new TextEncoder,
                Z = await window.crypto.subtle.importKey("raw", G.encode(B), {
                    name: "HMAC",
                    hash: {
                        name: "SHA-256"
                    }
                }, !1, ["sign"]);
            return window.crypto.subtle.sign("HMAC", Z, G.encode(Q))
        }
    }
    CjB.BrowserCrypto = HQ1
});
