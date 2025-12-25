var R3Q = U((M3Q) => {
    Object.defineProperty(M3Q, "__esModule", {
        value: !0
    });
    var OD4 = CQ(),
        N3Q = Xh(),
        q3Q = w3Q(),
        L3Q = "ModuleMetadata",
        MD4 = () => {
            return {
                name: L3Q,
                setupOnce() {},
                setup(A) {
                    if (typeof A.on !== "function") return;
                    A.on("beforeEnvelope", (Q) => {
                        OD4.forEachEnvelopeItem(Q, (B, G) => {
                            if (G === "event") {
                                let Z = Array.isArray(B) ? B[1] : void 0;
                                if (Z) q3Q.stripMetadataFromStackFrames(Z), B[1] = Z
                            }
                        })
                    })
                },
                processEvent(A, Q, B) {
                    let G = B.getOptions().stackParser;
                    return q3Q.addMetadataToStackFrames(G, A), A
                }
            }
        },
        O3Q = N3Q.defineIntegration(MD4),
        RD4 = N3Q.convertIntegrationFnToClass(L3Q, O3Q);
    M3Q.ModuleMetadata = RD4;
    M3Q.moduleMetadataIntegration = O3Q
});
