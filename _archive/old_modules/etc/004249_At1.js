var At1 = U((gPB) => {
    Object.defineProperty(gPB, "__esModule", {
        value: !0
    });
    gPB.InvalidSubjectTokenError = gPB.InvalidMessageFieldError = gPB.InvalidCodeFieldError = gPB.InvalidTokenTypeFieldError = gPB.InvalidExpirationTimeFieldError = gPB.InvalidSuccessFieldError = gPB.InvalidVersionFieldError = gPB.ExecutableResponseError = gPB.ExecutableResponse = void 0;
    var jQ1 = "urn:ietf:params:oauth:token-type:saml2",
        ns1 = "urn:ietf:params:oauth:token-type:id_token",
        as1 = "urn:ietf:params:oauth:token-type:jwt";
    class fPB {
        constructor(A) {
            if (!A.version) throw new os1("Executable response must contain a 'version' field.");
            if (A.success === void 0) throw new rs1("Executable response must contain a 'success' field.");
            if (this.version = A.version, this.success = A.success, this.success) {
                if (this.expirationTime = A.expiration_time, this.tokenType = A.token_type, this.tokenType !== jQ1 && this.tokenType !== ns1 && this.tokenType !== as1) throw new ss1(`Executable response must contain a 'token_type' field when successful and it must be one of ${ns1}, ${as1}, or ${jQ1}.`);
                if (this.tokenType === jQ1) {
                    if (!A.saml_response) throw new TQ1(`Executable response must contain a 'saml_response' field when token_type=${jQ1}.`);
                    this.subjectToken = A.saml_response
                } else {
                    if (!A.id_token) throw new TQ1(`Executable response must contain a 'id_token' field when token_type=${ns1} or ${as1}.`);
                    this.subjectToken = A.id_token
                }
            } else {
                if (!A.code) throw new ts1("Executable response must contain a 'code' field when unsuccessful.");
                if (!A.message) throw new es1("Executable response must contain a 'message' field when unsuccessful.");
                this.errorCode = A.code, this.errorMessage = A.message
            }
        }
        isValid() {
            return !this.isExpired() && this.success
        }
        isExpired() {
            return this.expirationTime !== void 0 && this.expirationTime < Math.round(Date.now() / 1000)
        }
    }
    gPB.ExecutableResponse = fPB;
    class Yu extends Error {
        constructor(A) {
            super(A);
            Object.setPrototypeOf(this, new.target.prototype)
        }
    }
    gPB.ExecutableResponseError = Yu;
    class os1 extends Yu {}
    gPB.InvalidVersionFieldError = os1;
    class rs1 extends Yu {}
    gPB.InvalidSuccessFieldError = rs1;
    class hPB extends Yu {}
    gPB.InvalidExpirationTimeFieldError = hPB;
    class ss1 extends Yu {}
    gPB.InvalidTokenTypeFieldError = ss1;
    class ts1 extends Yu {}
    gPB.InvalidCodeFieldError = ts1;
    class es1 extends Yu {}
    gPB.InvalidMessageFieldError = es1;
    class TQ1 extends Yu {}
    gPB.InvalidSubjectTokenError = TQ1
});
