var PQ1 = U((aPB) => {
    Object.defineProperty(aPB, "__esModule", {
        value: !0
    });
    aPB.PluggableAuthClient = aPB.ExecutableError = void 0;
    var vz3 = Mn(),
        kz3 = At1(),
        bz3 = pPB();
    class Gt1 extends Error {
        constructor(A, Q) {
            super(`The executable failed with exit code: ${Q} and error message: ${A}.`);
            this.code = Q, Object.setPrototypeOf(this, new.target.prototype)
        }
    }
    aPB.ExecutableError = Gt1;
    var fz3 = 30000,
        cPB = 5000,
        lPB = 120000,
        hz3 = "GOOGLE_EXTERNAL_ACCOUNT_ALLOW_EXECUTABLES",
        iPB = 1;
    class nPB extends vz3.BaseExternalAccountClient {
        constructor(A, Q) {
            super(A, Q);
            if (!A.credential_source.executable) throw Error('No valid Pluggable Auth "credential_source" provided.');
            if (this.command = A.credential_source.executable.command, !this.command) throw Error('No valid Pluggable Auth "credential_source" provided.');
            if (A.credential_source.executable.timeout_millis === void 0) this.timeoutMillis = fz3;
            else if (this.timeoutMillis = A.credential_source.executable.timeout_millis, this.timeoutMillis < cPB || this.timeoutMillis > lPB) throw Error(`Timeout must be between ${cPB} and ${lPB} milliseconds.`);
            this.outputFile = A.credential_source.executable.output_file, this.handler = new bz3.PluggableAuthHandler({
                command: this.command,
                timeoutMillis: this.timeoutMillis,
                outputFile: this.outputFile
            }), this.credentialSourceType = "executable"
        }
        async retrieveSubjectToken() {
            if (process.env[hz3] !== "1") throw Error("Pluggable Auth executables need to be explicitly allowed to run by setting the GOOGLE_EXTERNAL_ACCOUNT_ALLOW_EXECUTABLES environment Variable to 1.");
            let A = void 0;
            if (this.outputFile) A = await this.handler.retrieveCachedResponse();
            if (!A) {
                let Q = new Map;
                if (Q.set("GOOGLE_EXTERNAL_ACCOUNT_AUDIENCE", this.audience), Q.set("GOOGLE_EXTERNAL_ACCOUNT_TOKEN_TYPE", this.subjectTokenType), Q.set("GOOGLE_EXTERNAL_ACCOUNT_INTERACTIVE", "0"), this.outputFile) Q.set("GOOGLE_EXTERNAL_ACCOUNT_OUTPUT_FILE", this.outputFile);
                let B = this.getServiceAccountEmail();
                if (B) Q.set("GOOGLE_EXTERNAL_ACCOUNT_IMPERSONATED_EMAIL", B);
                A = await this.handler.retrieveResponseFromExecutable(Q)
            }
            if (A.version > iPB) throw Error(`Version of executable is not currently supported, maximum supported version is ${iPB}.`);
            if (!A.success) throw new Gt1(A.errorMessage, A.errorCode);
            if (this.outputFile) {
                if (!A.expirationTime) throw new kz3.InvalidExpirationTimeFieldError("The executable response must contain the `expiration_time` field for successful responses when an output_file has been specified in the configuration.")
            }
            if (A.isExpired()) throw Error("Executable response is expired.");
            return A.subjectToken
        }
    }
    aPB.PluggableAuthClient = nPB
});
