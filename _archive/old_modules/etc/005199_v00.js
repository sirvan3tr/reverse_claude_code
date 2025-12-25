class v00 {
    constructor(A, Q, B, G = {}) {
        if (!A || !Q) throw Error(`${Y_A}: tenantId and clientId are required parameters.`);
        this.tenantId = A, this.additionallyAllowedTenantIds = Bw(G === null || G === void 0 ? void 0 : G.additionallyAllowedTenants), this.sendCertificateChain = G.sendCertificateChain, this.certificateConfiguration = Object.assign({}, typeof B === "string" ? {
            certificatePath: B
        } : B);
        let Z = this.certificateConfiguration.certificate,
            Y = this.certificateConfiguration.certificatePath;
        if (!this.certificateConfiguration || !(Z || Y)) throw Error(`${Y_A}: Provide either a PEM certificate in string form, or the path to that certificate in the filesystem. To troubleshoot, visit https://aka.ms/azsdk/js/identity/serviceprincipalauthentication/troubleshoot.`);
        if (Z && Y) throw Error(`${Y_A}: To avoid unexpected behaviors, providing both the contents of a PEM certificate and the path to a PEM certificate is forbidden. To troubleshoot, visit https://aka.ms/azsdk/js/identity/serviceprincipalauthentication/troubleshoot.`);
        this.msalClient = Za(Q, A, Object.assign(Object.assign({}, G), {
            logger: wmB,
            tokenCredentialOptions: G
        }))
    }
    async getToken(A, Q = {}) {
        return iJ.withSpan(`${Y_A}.getToken`, Q, async (B) => {
            B.tenantId = gC(this.tenantId, B, this.additionallyAllowedTenantIds, wmB);
            let G = Array.isArray(A) ? A : [A],
                Z = await this.buildClientCertificate();
            return this.msalClient.getTokenByClientCertificate(G, Z, B)
        })
    }
    async buildClientCertificate() {
        var A;
        let Q = await RT3(this.certificateConfiguration, (A = this.sendCertificateChain) !== null && A !== void 0 ? A : !1),
            B;
        if (this.certificateConfiguration.certificatePassword !== void 0) B = OT3({
            key: Q.certificateContents,
            passphrase: this.certificateConfiguration.certificatePassword,
            format: "pem"
        }).export({
            format: "pem",
            type: "pkcs8"
        }).toString();
        else B = Q.certificateContents;
        return {
            thumbprint: Q.thumbprint,
            thumbprintSha256: Q.thumbprintSha256,
            privateKey: B,
            x5c: Q.x5c
        }
    }
}
