var iH2 = U((cH2) => {
    Object.defineProperty(cH2, "__esModule", {
        value: !0
    });
    cH2.compressAndSend = cH2.sendWithHttp = void 0;
    var HF5 = LA("zlib"),
        DF5 = LA("stream"),
        mH2 = fH2(),
        FF5 = RG1(),
        EF5 = uH2(),
        dH2 = `OTel-OTLP-Exporter-JavaScript/${EF5.VERSION}`;

    function zF5(A, Q, B, G, Z, Y, J, X, I) {
        let W = new URL(Q);
        if (Z) B["User-Agent"] = `${Z} ${dH2}`;
        else B["User-Agent"] = dH2;
        let K = {
                hostname: W.hostname,
                port: W.port,
                path: W.pathname,
                method: "POST",
                headers: B,
                agent: Y
            },
            V = A(K, (H) => {
                let D = [];
                H.on("data", (F) => D.push(F)), H.on("end", () => {
                    if (H.statusCode && H.statusCode < 299) X({
                        status: "success",
                        data: Buffer.concat(D)
                    });
                    else if (H.statusCode && (0, mH2.isExportRetryable)(H.statusCode)) X({
                        status: "retryable",
                        retryInMillis: (0, mH2.parseRetryAfterToMills)(H.headers["retry-after"])
                    });
                    else {
                        let F = new FF5.OTLPExporterError(H.statusMessage, H.statusCode, Buffer.concat(D).toString());
                        X({
                            status: "failure",
                            error: F
                        })
                    }
                })
            });
        V.setTimeout(I, () => {
            V.destroy(), X({
                status: "failure",
                error: Error("Request Timeout")
            })
        }), V.on("error", (H) => {
            X({
                status: "failure",
                error: H
            })
        }), pH2(V, G, J, (H) => {
            X({
                status: "failure",
                error: H
            })
        })
    }
    cH2.sendWithHttp = zF5;

    function pH2(A, Q, B, G) {
        let Z = CF5(B);
        if (Q === "gzip") A.setHeader("Content-Encoding", "gzip"), Z = Z.on("error", G).pipe(HF5.createGzip()).on("error", G);
        Z.pipe(A).on("error", G)
    }
    cH2.compressAndSend = pH2;

    function CF5(A) {
        let Q = new DF5.Readable;
        return Q.push(A), Q.push(null), Q
    }
});
