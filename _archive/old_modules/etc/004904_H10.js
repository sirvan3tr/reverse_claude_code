var H10 = U((AbB) => {
    Object.defineProperty(AbB, "__esModule", {
        value: !0
    });
    AbB.default = Rq3;
    AbB.URL = AbB.DNS = void 0;
    var Lq3 = skB(xRA()),
        Oq3 = skB(V10());

    function skB(A) {
        return A && A.__esModule ? A : {
            default: A
        }
    }

    function Mq3(A) {
        A = unescape(encodeURIComponent(A));
        let Q = [];
        for (let B = 0; B < A.length; ++B) Q.push(A.charCodeAt(B));
        return Q
    }
    var tkB = "6ba7b810-9dad-11d1-80b4-00c04fd430c8";
    AbB.DNS = tkB;
    var ekB = "6ba7b811-9dad-11d1-80b4-00c04fd430c8";
    AbB.URL = ekB;

    function Rq3(A, Q, B) {
        function G(Z, Y, J, X) {
            if (typeof Z === "string") Z = Mq3(Z);
            if (typeof Y === "string") Y = (0, Oq3.default)(Y);
            if (Y.length !== 16) throw TypeError("Namespace must be array-like (16 iterable integer values, 0-255)");
            let I = new Uint8Array(16 + Z.length);
            if (I.set(Y), I.set(Z, Y.length), I = B(I), I[6] = I[6] & 15 | Q, I[8] = I[8] & 63 | 128, J) {
                X = X || 0;
                for (let W = 0; W < 16; ++W) J[X + W] = I[W];
                return J
            }
            return (0, Lq3.default)(I)
        }
        try {
            G.name = A
        } catch (Z) {}
        return G.DNS = tkB, G.URL = ekB, G
    }
});
