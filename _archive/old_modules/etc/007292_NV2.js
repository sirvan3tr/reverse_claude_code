var NV2 = U((wV2) => {
    Object.defineProperty(wV2, "__esModule", {
        value: !0
    });
    wV2.hexToBinary = void 0;

    function UV2(A) {
        if (A >= 48 && A <= 57) return A - 48;
        if (A >= 97 && A <= 102) return A - 87;
        return A - 55
    }

    function yH5(A) {
        let Q = new Uint8Array(A.length / 2),
            B = 0;
        for (let G = 0; G < A.length; G += 2) {
            let Z = UV2(A.charCodeAt(G)),
                Y = UV2(A.charCodeAt(G + 1));
            Q[B++] = Z << 4 | Y
        }
        return Q
    }
    wV2.hexToBinary = yH5
});
