var _LB = U((MLB) => {
    Object.defineProperty(MLB, "__esModule", {
        value: !0
    });
    MLB.sdkStreamMixin = void 0;
    var lY3 = LLB(),
        iY3 = xAA(),
        Mo1 = LA("stream"),
        nY3 = LA("util"),
        OLB = "The stream has already been transformed.",
        aY3 = (A) => {
            var Q, B;
            if (!(A instanceof Mo1.Readable)) {
                let Y = ((B = (Q = A === null || A === void 0 ? void 0 : A.__proto__) === null || Q === void 0 ? void 0 : Q.constructor) === null || B === void 0 ? void 0 : B.name) || A;
                throw Error(`Unexpected stream implementation, expect Stream.Readable instance, got ${Y}`)
            }
            let G = !1,
                Z = async () => {
                    if (G) throw Error(OLB);
                    return G = !0, await (0, lY3.streamCollector)(A)
                };
            return Object.assign(A, {
                transformToByteArray: Z,
                transformToString: async (Y) => {
                    let J = await Z();
                    if (Y === void 0 || Buffer.isEncoding(Y)) return (0, iY3.fromArrayBuffer)(J.buffer, J.byteOffset, J.byteLength).toString(Y);
                    else return new nY3.TextDecoder(Y).decode(J)
                },
                transformToWebStream: () => {
                    if (G) throw Error(OLB);
                    if (A.readableFlowing !== null) throw Error("The stream has been consumed by other callbacks.");
                    if (typeof Mo1.Readable.toWeb !== "function") throw Error("Readable.toWeb() is not supported. Please make sure you are using Node.js >= 17.0.0, or polyfill is available.");
                    return G = !0, Mo1.Readable.toWeb(A)
                }
            })
        };
    MLB.sdkStreamMixin = aY3
});
