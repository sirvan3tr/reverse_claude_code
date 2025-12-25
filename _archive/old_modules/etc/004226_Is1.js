var Is1 = U((JTB) => {
    Object.defineProperty(JTB, "__esModule", {
        value: !0
    });
    JTB.IdTokenClient = void 0;
    var hF3 = i0A();
    class YTB extends hF3.OAuth2Client {
        constructor(A) {
            super(A);
            this.targetAudience = A.targetAudience, this.idTokenProvider = A.idTokenProvider
        }
        async getRequestMetadataAsync(A) {
            if (!this.credentials.id_token || !this.credentials.expiry_date || this.isTokenExpiring()) {
                let B = await this.idTokenProvider.fetchIdToken(this.targetAudience);
                this.credentials = {
                    id_token: B,
                    expiry_date: this.getIdTokenExpiryDate(B)
                }
            }
            return {
                headers: {
                    Authorization: "Bearer " + this.credentials.id_token
                }
            }
        }
        getIdTokenExpiryDate(A) {
            let Q = A.split(".")[1];
            if (Q) return JSON.parse(Buffer.from(Q, "base64").toString("ascii")).exp * 1000
        }
    }
    JTB.IdTokenClient = YTB
});
