var xr1 = U((AR) => {
    var _V3 = AR && AR.__importDefault || function(A) {
            return A && A.__esModule ? A : {
                default: A
            }
        },
        MRB;
    Object.defineProperty(AR, "__esModule", {
        value: !0
    });
    AR.GaxiosError = AR.GAXIOS_ERROR_SYMBOL = void 0;
    AR.defaultErrorRedactor = _RB;
    var jV3 = LA("url"),
        Pr1 = ORB(),
        RRB = _V3(eo1());
    AR.GAXIOS_ERROR_SYMBOL = Symbol.for(`${Pr1.pkg.name}-gaxios-error`);
    class Sr1 extends Error {
        static[(MRB = AR.GAXIOS_ERROR_SYMBOL, Symbol.hasInstance)](A) {
            if (A && typeof A === "object" && AR.GAXIOS_ERROR_SYMBOL in A && A[AR.GAXIOS_ERROR_SYMBOL] === Pr1.pkg.version) return !0;
            return Function.prototype[Symbol.hasInstance].call(Sr1, A)
        }
        constructor(A, Q, B, G) {
            var Z;
            super(A);
            if (this.config = Q, this.response = B, this.error = G, this[MRB] = Pr1.pkg.version, this.config = (0, RRB.default)(!0, {}, Q), this.response) this.response.config = (0, RRB.default)(!0, {}, this.response.config);
            if (this.response) {
                try {
                    this.response.data = TV3(this.config.responseType, (Z = this.response) === null || Z === void 0 ? void 0 : Z.data)
                } catch (Y) {}
                this.status = this.response.status
            }
            if (G && "code" in G && G.code) this.code = G.code;
            if (Q.errorRedactor) Q.errorRedactor({
                config: this.config,
                response: this.response
            })
        }
    }
    AR.GaxiosError = Sr1;

    function TV3(A, Q) {
        switch (A) {
            case "stream":
                return Q;
            case "json":
                return JSON.parse(JSON.stringify(Q));
            case "arraybuffer":
                return JSON.parse(Buffer.from(Q).toString("utf8"));
            case "blob":
                return JSON.parse(Q.text());
            default:
                return Q
        }
    }

    function _RB(A) {
        function B(Y) {
            if (!Y) return;
            for (let J of Object.keys(Y)) {
                if (/^authentication$/i.test(J)) Y[J] = "<<REDACTED> - See `errorRedactor` option in `gaxios` for configuration>.";
                if (/^authorization$/i.test(J)) Y[J] = "<<REDACTED> - See `errorRedactor` option in `gaxios` for configuration>.";
                if (/secret/i.test(J)) Y[J] = "<<REDACTED> - See `errorRedactor` option in `gaxios` for configuration>."
            }
        }

        function G(Y, J) {
            if (typeof Y === "object" && Y !== null && typeof Y[J] === "string") {
                let X = Y[J];
                if (/grant_type=/i.test(X) || /assertion=/i.test(X) || /secret/i.test(X)) Y[J] = "<<REDACTED> - See `errorRedactor` option in `gaxios` for configuration>."
            }
        }

        function Z(Y) {
            if (typeof Y === "object" && Y !== null) {
                if ("grant_type" in Y) Y.grant_type = "<<REDACTED> - See `errorRedactor` option in `gaxios` for configuration>.";
                if ("assertion" in Y) Y.assertion = "<<REDACTED> - See `errorRedactor` option in `gaxios` for configuration>.";
                if ("client_secret" in Y) Y.client_secret = "<<REDACTED> - See `errorRedactor` option in `gaxios` for configuration>."
            }
        }
        if (A.config) {
            B(A.config.headers), G(A.config, "data"), Z(A.config.data), G(A.config, "body"), Z(A.config.body);
            try {
                let Y = new jV3.URL("", A.config.url);
                if (Y.searchParams.has("token")) Y.searchParams.set("token", "<<REDACTED> - See `errorRedactor` option in `gaxios` for configuration>.");
                if (Y.searchParams.has("client_secret")) Y.searchParams.set("client_secret", "<<REDACTED> - See `errorRedactor` option in `gaxios` for configuration>.");
                A.config.url = Y.toString()
            } catch (Y) {}
        }
        if (A.response) _RB({
            config: A.response.config
        }), B(A.response.headers), G(A.response, "data"), Z(A.response.data);
        return A
    }
});
