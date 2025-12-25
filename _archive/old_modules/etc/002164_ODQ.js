var ODQ = U((NDQ) => {
    Object.defineProperty(NDQ, "__esModule", {
        value: !0
    });
    NDQ.sdkStreamMixin = void 0;
    var Mm4 = zDQ(),
        Rm4 = F7A(),
        _m4 = $DQ(),
        jm4 = kG(),
        UDQ = Zl(),
        wDQ = "The stream has already been transformed.",
        Tm4 = (A) => {
            if (!qDQ(A) && !(0, UDQ.isReadableStream)(A)) {
                let Z = A?.__proto__?.constructor?.name || A;
                throw Error(`Unexpected stream implementation, expect Blob or ReadableStream, got ${Z}`)
            }
            let Q = !1,
                B = async () => {
                    if (Q) throw Error(wDQ);
                    return Q = !0, await (0, Mm4.streamCollector)(A)
                }, G = (Z) => {
                    if (typeof Z.stream !== "function") throw Error(`Cannot transform payload Blob to web stream. Please make sure the Blob.stream() is polyfilled.
If you are using React Native, this API is not yet supported, see: https://react-native.canny.io/feature-requests/p/fetch-streaming-body`);
                    return Z.stream()
                };
            return Object.assign(A, {
                transformToByteArray: B,
                transformToString: async (Z) => {
                    let Y = await B();
                    if (Z === "base64") return (0, Rm4.toBase64)(Y);
                    else if (Z === "hex") return (0, _m4.toHex)(Y);
                    else if (Z === void 0 || Z === "utf8" || Z === "utf-8") return (0, jm4.toUtf8)(Y);
                    else if (typeof TextDecoder === "function") return new TextDecoder(Z).decode(Y);
                    else throw Error("TextDecoder is not available, please make sure polyfill is provided.")
                },
                transformToWebStream: () => {
                    if (Q) throw Error(wDQ);
                    if (Q = !0, qDQ(A)) return G(A);
                    else if ((0, UDQ.isReadableStream)(A)) return A;
                    else throw Error(`Cannot transform payload to web stream, got ${A}`)
                }
            })
        };
    NDQ.sdkStreamMixin = Tm4;
    var qDQ = (A) => typeof Blob === "function" && A instanceof Blob
});
