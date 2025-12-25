class F10 {
    constructor() {
        this.hashUtils = new mQA
    }
    async generatePkceCodes() {
        let A = this.generateCodeVerifier(),
            Q = this.generateCodeChallengeFromVerifier(A);
        return {
            verifier: A,
            challenge: Q
        }
    }
    generateCodeVerifier() {
        let A = [],
            Q = 256 - 256 % Q21.CV_CHARSET.length;
        while (A.length <= qkB) {
            let G = KN3.randomBytes(1)[0];
            if (G >= Q) continue;
            let Z = G % Q21.CV_CHARSET.length;
            A.push(Q21.CV_CHARSET[Z])
        }
        let B = A.join(c0.EMPTY_STRING);
        return Iw.base64EncodeUrl(B)
    }
    generateCodeChallengeFromVerifier(A) {
        return Iw.base64EncodeUrl(this.hashUtils.sha256(A).toString(zF.BASE64), zF.BASE64)
    }
}
