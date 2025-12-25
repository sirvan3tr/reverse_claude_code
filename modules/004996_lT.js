class lT {
    static fromAssertion(A) {
        let Q = new lT;
        return Q.jwt = A, Q
    }
    static fromCertificate(A, Q, B) {
        let G = new lT;
        if (G.privateKey = Q, G.thumbprint = A, G.useSha256 = !1, B) G.publicCertificate = this.parseCertificate(B);
        return G
    }
    static fromCertificateWithSha256Thumbprint(A, Q, B) {
        let G = new lT;
        if (G.privateKey = Q, G.thumbprint = A, G.useSha256 = !0, B) G.publicCertificate = this.parseCertificate(B);
        return G
    }
    getJwt(A, Q, B) {
        if (this.privateKey && this.thumbprint) {
            if (this.jwt && !this.isExpired() && Q === this.issuer && B === this.jwtAudience) return this.jwt;
            return this.createJwt(A, Q, B)
        }
        if (this.jwt) return this.jwt;
        throw YQ(EZ.invalidAssertion)
    }
    createJwt(A, Q, B) {
        this.issuer = Q, this.jwtAudience = B;
        let G = eY.nowSeconds();
        this.expirationTime = G + 600;
        let Y = {
                alg: this.useSha256 ? WR.PSS_256 : WR.RSA_256
            },
            J = this.useSha256 ? WR.X5T_256 : WR.X5T;
        if (Object.assign(Y, {
                [J]: Iw.base64EncodeUrl(this.thumbprint, zF.HEX)
            }), this.publicCertificate) Object.assign(Y, {
            [WR.X5C]: this.publicCertificate
        });
        let X = {
            [WR.AUDIENCE]: this.jwtAudience,
            [WR.EXPIRATION_TIME]: this.expirationTime,
            [WR.ISSUER]: this.issuer,
            [WR.SUBJECT]: this.issuer,
            [WR.NOT_BEFORE]: G,
            [WR.JWT_ID]: A.createNewGuid()
        };
        return this.jwt = sgB.default.sign(X, this.privateKey, {
            header: Y
        }), this.jwt
    }
    isExpired() {
        return this.expirationTime < eY.nowSeconds()
    }
    static parseCertificate(A) {
        let Q = /-----BEGIN CERTIFICATE-----\r*\n(.+?)\r*\n-----END CERTIFICATE-----/gs,
            B = [],
            G;
        while ((G = Q.exec(A)) !== null) B.push(G[1].replace(/\r*\n/g, c0.EMPTY_STRING));
        return B
    }
}
