var LPB = U((qPB) => {
    Object.defineProperty(qPB, "__esModule", {
        value: !0
    });
    qPB.UrlSubjectTokenSupplier = void 0;
    class wPB {
        constructor(A) {
            this.url = A.url, this.formatType = A.formatType, this.subjectTokenFieldName = A.subjectTokenFieldName, this.headers = A.headers, this.additionalGaxiosOptions = A.additionalGaxiosOptions
        }
        async getSubjectToken(A) {
            let Q = {
                    ...this.additionalGaxiosOptions,
                    url: this.url,
                    method: "GET",
                    headers: this.headers,
                    responseType: this.formatType
                },
                B;
            if (this.formatType === "text") B = (await A.transporter.request(Q)).data;
            else if (this.formatType === "json" && this.subjectTokenFieldName) B = (await A.transporter.request(Q)).data[this.subjectTokenFieldName];
            if (!B) throw Error("Unable to parse the subject_token from the credential_source URL");
            return B
        }
    }
    qPB.UrlSubjectTokenSupplier = wPB
});
