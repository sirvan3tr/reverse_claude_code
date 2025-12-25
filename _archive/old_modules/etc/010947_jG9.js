var jG9 = U((ztY, _G9) => {
    var O_ = XFA();
    _G9.exports = function(A, Q, B, G) {
        let Z = [O_.COLORTYPE_COLOR_ALPHA, O_.COLORTYPE_ALPHA].indexOf(G.colorType) !== -1;
        if (G.colorType === G.inputColorType) {
            let F = function() {
                let E = new ArrayBuffer(2);
                return new DataView(E).setInt16(0, 256, !0), new Int16Array(E)[0] !== 256
            }();
            if (G.bitDepth === 8 || G.bitDepth === 16 && F) return A
        }
        let Y = G.bitDepth !== 16 ? A : new Uint16Array(A.buffer),
            J = 255,
            X = O_.COLORTYPE_TO_BPP_MAP[G.inputColorType];
        if (X === 4 && !G.inputHasAlpha) X = 3;
        let I = O_.COLORTYPE_TO_BPP_MAP[G.colorType];
        if (G.bitDepth === 16) J = 65535, I *= 2;
        let W = Buffer.alloc(Q * B * I),
            K = 0,
            V = 0,
            H = G.bgColor || {};
        if (H.red === void 0) H.red = J;
        if (H.green === void 0) H.green = J;
        if (H.blue === void 0) H.blue = J;

        function D() {
            let F, E, z, $ = J;
            switch (G.inputColorType) {
                case O_.COLORTYPE_COLOR_ALPHA:
                    $ = Y[K + 3], F = Y[K], E = Y[K + 1], z = Y[K + 2];
                    break;
                case O_.COLORTYPE_COLOR:
                    F = Y[K], E = Y[K + 1], z = Y[K + 2];
                    break;
                case O_.COLORTYPE_ALPHA:
                    $ = Y[K + 1], F = Y[K], E = F, z = F;
                    break;
                case O_.COLORTYPE_GRAYSCALE:
                    F = Y[K], E = F, z = F;
                    break;
                default:
                    throw Error("input color type:" + G.inputColorType + " is not supported at present")
            }
            if (G.inputHasAlpha) {
                if (!Z) $ /= J, F = Math.min(Math.max(Math.round((1 - $) * H.red + $ * F), 0), J), E = Math.min(Math.max(Math.round((1 - $) * H.green + $ * E), 0), J), z = Math.min(Math.max(Math.round((1 - $) * H.blue + $ * z), 0), J)
            }
            return {
                red: F,
                green: E,
                blue: z,
                alpha: $
            }
        }
        for (let F = 0; F < B; F++)
            for (let E = 0; E < Q; E++) {
                let z = D(Y, K);
                switch (G.colorType) {
                    case O_.COLORTYPE_COLOR_ALPHA:
                    case O_.COLORTYPE_COLOR:
                        if (G.bitDepth === 8) {
                            if (W[V] = z.red, W[V + 1] = z.green, W[V + 2] = z.blue, Z) W[V + 3] = z.alpha
                        } else if (W.writeUInt16BE(z.red, V), W.writeUInt16BE(z.green, V + 2), W.writeUInt16BE(z.blue, V + 4), Z) W.writeUInt16BE(z.alpha, V + 6);
                        break;
                    case O_.COLORTYPE_ALPHA:
                    case O_.COLORTYPE_GRAYSCALE: {
                        let $ = (z.red + z.green + z.blue) / 3;
                        if (G.bitDepth === 8) {
                            if (W[V] = $, Z) W[V + 1] = z.alpha
                        } else if (W.writeUInt16BE($, V), Z) W.writeUInt16BE(z.alpha, V + 2);
                        break
                    }
                    default:
                        throw Error("unrecognised color Type " + G.colorType)
                }
                K += X, V += I
            }
        return W
    }
});
