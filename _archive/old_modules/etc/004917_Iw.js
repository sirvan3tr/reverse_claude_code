class Iw {
    static base64Encode(A, Q) {
        return Buffer.from(A, Q).toString(zF.BASE64)
    }
    static base64EncodeUrl(A, Q) {
        return Iw.base64Encode(A, Q).replace(/=/g, c0.EMPTY_STRING).replace(/\+/g, "-").replace(/\//g, "_")
    }
    static base64Decode(A) {
        return Buffer.from(A, zF.BASE64).toString("utf8")
    }
    static base64DecodeUrl(A) {
        let Q = A.replace(/-/g, "+").replace(/_/g, "/");
        while (Q.length % 4) Q += "=";
        return Iw.base64Decode(Q)
    }
}
