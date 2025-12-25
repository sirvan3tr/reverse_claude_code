var jDQ = U((RDQ) => {
    Object.defineProperty(RDQ, "__esModule", {
        value: !0
    });
    RDQ.sdkStreamMixin = void 0;
    var Pm4 = QN(),
        Sm4 = scA(),
        uR1 = LA("stream"),
        xm4 = ODQ(),
        MDQ = "The stream has already been transformed.",
        ym4 = (A) => {
            if (!(A instanceof uR1.Readable)) try {
                return (0, xm4.sdkStreamMixin)(A)
            } catch (G) {
                let Z = A?.__proto__?.constructor?.name || A;
                throw Error(`Unexpected stream implementation, expect Stream.Readable instance, got ${Z}`)
            }
            let Q = !1,
                B = async () => {
                    if (Q) throw Error(MDQ);
                    return Q = !0, await (0, Pm4.streamCollector)(A)
                };
            return Object.assign(A, {
                transformToByteArray: B,
                transformToString: async (G) => {
                    let Z = await B();
                    if (G === void 0 || Buffer.isEncoding(G)) return (0, Sm4.fromArrayBuffer)(Z.buffer, Z.byteOffset, Z.byteLength).toString(G);
                    else return new TextDecoder(G).decode(Z)
                },
                transformToWebStream: () => {
                    if (Q) throw Error(MDQ);
                    if (A.readableFlowing !== null) throw Error("The stream has been consumed by other callbacks.");
                    if (typeof uR1.Readable.toWeb !== "function") throw Error("Readable.toWeb() is not supported. Please ensure a polyfill is available.");
                    return Q = !0, uR1.Readable.toWeb(A)
                }
            })
        };
    RDQ.sdkStreamMixin = ym4
});
