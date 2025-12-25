var hr1 = U((aRB) => {
    Object.defineProperty(aRB, "__esModule", {
        value: !0
    });
    aRB.URL = aRB.DNS = void 0;
    aRB.default = XH3;
    var GH3 = hOA(),
        ZH3 = YH3(fr1());

    function YH3(A) {
        return A && A.__esModule ? A : {
            default: A
        }
    }

    function JH3(A) {
        A = unescape(encodeURIComponent(A));
        let Q = [];
        for (let B = 0; B < A.length; ++B) Q.push(A.charCodeAt(B));
        return Q
    }
    var iRB = "6ba7b810-9dad-11d1-80b4-00c04fd430c8";
    aRB.DNS = iRB;
    var nRB = "6ba7b811-9dad-11d1-80b4-00c04fd430c8";
    aRB.URL = nRB;

    function XH3(A, Q, B) {
        function G(Z, Y, J, X) {
            var I;
            if (typeof Z === "string") Z = JH3(Z);
            if (typeof Y === "string") Y = (0, ZH3.default)(Y);
            if (((I = Y) === null || I === void 0 ? void 0 : I.length) !== 16) throw TypeError("Namespace must be array-like (16 iterable integer values, 0-255)");
            let W = new Uint8Array(16 + Z.length);
            if (W.set(Y), W.set(Z, Y.length), W = B(W), W[6] = W[6] & 15 | Q, W[8] = W[8] & 63 | 128, J) {
                X = X || 0;
                for (let K = 0; K < 16; ++K) J[X + K] = W[K];
                return J
            }
            return (0, GH3.unsafeStringify)(W)
        }
        try {
            G.name = A
        } catch (Z) {}
        return G.DNS = iRB, G.URL = nRB, G
    }
});
