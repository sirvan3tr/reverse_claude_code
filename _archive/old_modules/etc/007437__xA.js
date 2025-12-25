var _xA = U((qq2) => {
    Object.defineProperty(qq2, "__esModule", {
        value: !0
    });
    qq2.createOtlpGrpcExporterTransport = qq2.GrpcExporterTransport = qq2.createEmptyMetadata = qq2.createSslCredentials = qq2.createInsecureCredentials = void 0;
    var C_5 = hD2(),
        wq2 = `OTel-OTLP-Exporter-JavaScript/${C_5.VERSION}`;

    function $_5(A) {
        if (A) return `${A} ${wq2}`;
        return wq2
    }
    var U_5 = 0,
        w_5 = 2;

    function q_5(A) {
        return A === "gzip" ? w_5 : U_5
    }

    function N_5() {
        let {
            credentials: A
        } = RxA();
        return A.createInsecure()
    }
    qq2.createInsecureCredentials = N_5;

    function L_5(A, Q, B) {
        let {
            credentials: G
        } = RxA();
        return G.createSsl(A, Q, B)
    }
    qq2.createSslCredentials = L_5;

    function O_5() {
        let {
            Metadata: A
        } = RxA();
        return new A
    }
    qq2.createEmptyMetadata = O_5;
    class $K0 {
        _parameters;
        _client;
        _metadata;
        constructor(A) {
            this._parameters = A
        }
        shutdown() {
            this._client?.close()
        }
        send(A, Q) {
            let B = Buffer.from(A);
            if (this._client == null) {
                let {
                    createServiceClientConstructor: G
                } = Uq2();
                try {
                    this._metadata = this._parameters.metadata()
                } catch (Y) {
                    return Promise.resolve({
                        status: "failure",
                        error: Y
                    })
                }
                let Z = G(this._parameters.grpcPath, this._parameters.grpcName);
                try {
                    this._client = new Z(this._parameters.address, this._parameters.credentials(), {
                        "grpc.default_compression_algorithm": q_5(this._parameters.compression),
                        "grpc.primary_user_agent": $_5(this._parameters.userAgent)
                    })
                } catch (Y) {
                    return Promise.resolve({
                        status: "failure",
                        error: Y
                    })
                }
            }
            return new Promise((G) => {
                let Z = Date.now() + Q;
                if (this._metadata == null) return G({
                    error: Error("metadata was null"),
                    status: "failure"
                });
                this._client.export(B, this._metadata, {
                    deadline: Z
                }, (Y, J) => {
                    if (Y) G({
                        status: "failure",
                        error: Y
                    });
                    else G({
                        data: J,
                        status: "success"
                    })
                })
            })
        }
    }
    qq2.GrpcExporterTransport = $K0;

    function M_5(A) {
        return new $K0(A)
    }
    qq2.createOtlpGrpcExporterTransport = M_5
});
