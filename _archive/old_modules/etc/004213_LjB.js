var LjB = U((qjB) => {
    Object.defineProperty(qjB, "__esModule", {
        value: !0
    });
    qjB.NodeCrypto = void 0;
    var aJA = LA("crypto");
    class wjB {
        async sha256DigestBase64(A) {
            return aJA.createHash("sha256").update(A).digest("base64")
        }
        randomBytesBase64(A) {
            return aJA.randomBytes(A).toString("base64")
        }
        async verify(A, Q, B) {
            let G = aJA.createVerify("RSA-SHA256");
            return G.update(Q), G.end(), G.verify(A, B, "base64")
        }
        async sign(A, Q) {
            let B = aJA.createSign("RSA-SHA256");
            return B.update(Q), B.end(), B.sign(A, "base64")
        }
        decodeBase64StringUtf8(A) {
            return Buffer.from(A, "base64").toString("utf-8")
        }
        encodeBase64StringUtf8(A) {
            return Buffer.from(A, "utf-8").toString("base64")
        }
        async sha256DigestHex(A) {
            return aJA.createHash("sha256").update(A).digest("hex")
        }
        async signWithHmacSha256(A, Q) {
            let B = typeof A === "string" ? A : GF3(A);
            return BF3(aJA.createHmac("sha256", B).update(Q).digest())
        }
    }
    qjB.NodeCrypto = wjB;

    function BF3(A) {
        return A.buffer.slice(A.byteOffset, A.byteOffset + A.byteLength)
    }

    function GF3(A) {
        return Buffer.from(A)
    }
});
