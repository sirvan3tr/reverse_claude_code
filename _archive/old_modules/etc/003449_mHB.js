var mHB = U((OKG, uHB) => {
    var XLA = Ki1(),
        ILA = fHB(),
        hHB = Object.hasOwnProperty,
        gHB = Object.create(null);
    for (JLA in XLA)
        if (hHB.call(XLA, JLA)) gHB[XLA[JLA]] = JLA;
    var JLA, _N = uHB.exports = {
        to: {},
        get: {}
    };
    _N.get = function(A) {
        var Q = A.substring(0, 3).toLowerCase(),
            B, G;
        switch (Q) {
            case "hsl":
                B = _N.get.hsl(A), G = "hsl";
                break;
            case "hwb":
                B = _N.get.hwb(A), G = "hwb";
                break;
            default:
                B = _N.get.rgb(A), G = "rgb";
                break
        }
        if (!B) return null;
        return {
            model: G,
            value: B
        }
    };
    _N.get.rgb = function(A) {
        if (!A) return null;
        var Q = /^#([a-f0-9]{3,4})$/i,
            B = /^#([a-f0-9]{6})([a-f0-9]{2})?$/i,
            G = /^rgba?\(\s*([+-]?\d+)(?=[\s,])\s*(?:,\s*)?([+-]?\d+)(?=[\s,])\s*(?:,\s*)?([+-]?\d+)\s*(?:[,|\/]\s*([+-]?[\d\.]+)(%?)\s*)?\)$/,
            Z = /^rgba?\(\s*([+-]?[\d\.]+)\%\s*,?\s*([+-]?[\d\.]+)\%\s*,?\s*([+-]?[\d\.]+)\%\s*(?:[,|\/]\s*([+-]?[\d\.]+)(%?)\s*)?\)$/,
            Y = /^(\w+)$/,
            J = [0, 0, 0, 1],
            X, I, W;
        if (X = A.match(B)) {
            W = X[2], X = X[1];
            for (I = 0; I < 3; I++) {
                var K = I * 2;
                J[I] = parseInt(X.slice(K, K + 2), 16)
            }
            if (W) J[3] = parseInt(W, 16) / 255
        } else if (X = A.match(Q)) {
            X = X[1], W = X[3];
            for (I = 0; I < 3; I++) J[I] = parseInt(X[I] + X[I], 16);
            if (W) J[3] = parseInt(W + W, 16) / 255
        } else if (X = A.match(G)) {
            for (I = 0; I < 3; I++) J[I] = parseInt(X[I + 1], 0);
            if (X[4])
                if (X[5]) J[3] = parseFloat(X[4]) * 0.01;
                else J[3] = parseFloat(X[4])
        } else if (X = A.match(Z)) {
            for (I = 0; I < 3; I++) J[I] = Math.round(parseFloat(X[I + 1]) * 2.55);
            if (X[4])
                if (X[5]) J[3] = parseFloat(X[4]) * 0.01;
                else J[3] = parseFloat(X[4])
        } else if (X = A.match(Y)) {
            if (X[1] === "transparent") return [0, 0, 0, 0];
            if (!hHB.call(XLA, X[1])) return null;
            return J = XLA[X[1]], J[3] = 1, J
        } else return null;
        for (I = 0; I < 3; I++) J[I] = fi(J[I], 0, 255);
        return J[3] = fi(J[3], 0, 1), J
    };
    _N.get.hsl = function(A) {
        if (!A) return null;
        var Q = /^hsla?\(\s*([+-]?(?:\d{0,3}\.)?\d+)(?:deg)?\s*,?\s*([+-]?[\d\.]+)%\s*,?\s*([+-]?[\d\.]+)%\s*(?:[,|\/]\s*([+-]?(?=\.\d|\d)(?:0|[1-9]\d*)?(?:\.\d*)?(?:[eE][+-]?\d+)?)\s*)?\)$/,
            B = A.match(Q);
        if (B) {
            var G = parseFloat(B[4]),
                Z = (parseFloat(B[1]) % 360 + 360) % 360,
                Y = fi(parseFloat(B[2]), 0, 100),
                J = fi(parseFloat(B[3]), 0, 100),
                X = fi(isNaN(G) ? 1 : G, 0, 1);
            return [Z, Y, J, X]
        }
        return null
    };
    _N.get.hwb = function(A) {
        if (!A) return null;
        var Q = /^hwb\(\s*([+-]?\d{0,3}(?:\.\d+)?)(?:deg)?\s*,\s*([+-]?[\d\.]+)%\s*,\s*([+-]?[\d\.]+)%\s*(?:,\s*([+-]?(?=\.\d|\d)(?:0|[1-9]\d*)?(?:\.\d*)?(?:[eE][+-]?\d+)?)\s*)?\)$/,
            B = A.match(Q);
        if (B) {
            var G = parseFloat(B[4]),
                Z = (parseFloat(B[1]) % 360 + 360) % 360,
                Y = fi(parseFloat(B[2]), 0, 100),
                J = fi(parseFloat(B[3]), 0, 100),
                X = fi(isNaN(G) ? 1 : G, 0, 1);
            return [Z, Y, J, X]
        }
        return null
    };
    _N.to.hex = function() {
        var A = ILA(arguments);
        return "#" + ceA(A[0]) + ceA(A[1]) + ceA(A[2]) + (A[3] < 1 ? ceA(Math.round(A[3] * 255)) : "")
    };
    _N.to.rgb = function() {
        var A = ILA(arguments);
        return A.length < 4 || A[3] === 1 ? "rgb(" + Math.round(A[0]) + ", " + Math.round(A[1]) + ", " + Math.round(A[2]) + ")" : "rgba(" + Math.round(A[0]) + ", " + Math.round(A[1]) + ", " + Math.round(A[2]) + ", " + A[3] + ")"
    };
    _N.to.rgb.percent = function() {
        var A = ILA(arguments),
            Q = Math.round(A[0] / 255 * 100),
            B = Math.round(A[1] / 255 * 100),
            G = Math.round(A[2] / 255 * 100);
        return A.length < 4 || A[3] === 1 ? "rgb(" + Q + "%, " + B + "%, " + G + "%)" : "rgba(" + Q + "%, " + B + "%, " + G + "%, " + A[3] + ")"
    };
    _N.to.hsl = function() {
        var A = ILA(arguments);
        return A.length < 4 || A[3] === 1 ? "hsl(" + A[0] + ", " + A[1] + "%, " + A[2] + "%)" : "hsla(" + A[0] + ", " + A[1] + "%, " + A[2] + "%, " + A[3] + ")"
    };
    _N.to.hwb = function() {
        var A = ILA(arguments),
            Q = "";
        if (A.length >= 4 && A[3] !== 1) Q = ", " + A[3];
        return "hwb(" + A[0] + ", " + A[1] + "%, " + A[2] + "%" + Q + ")"
    };
    _N.to.keyword = function(A) {
        return gHB[A.slice(0, 3)]
    };

    function fi(A, Q, B) {
        return Math.min(Math.max(Q, A), B)
    }

    function ceA(A) {
        var Q = Math.round(A).toString(16).toUpperCase();
        return Q.length < 2 ? "0" + Q : Q
    }
});
