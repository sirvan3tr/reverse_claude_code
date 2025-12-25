var Z02 = U((g9Z, G02) => {
    var PTA = S50();

    function Ct3(A, Q) {
        if (A = PTA.trimRight(A), A[A.length - 1] !== ";") A += ";";
        var B = A.length,
            G = !1,
            Z = 0,
            Y = 0,
            J = "";

        function X() {
            if (!G) {
                var K = PTA.trim(A.slice(Z, Y)),
                    V = K.indexOf(":");
                if (V !== -1) {
                    var H = PTA.trim(K.slice(0, V)),
                        D = PTA.trim(K.slice(V + 1));
                    if (H) {
                        var F = Q(Z, J.length, H, D, K);
                        if (F) J += F + "; "
                    }
                }
            }
            Z = Y + 1
        }
        for (; Y < B; Y++) {
            var I = A[Y];
            if (I === "/" && A[Y + 1] === "*") {
                var W = A.indexOf("*/", Y + 2);
                if (W === -1) break;
                Y = W + 1, Z = Y + 1, G = !1
            } else if (I === "(") G = !0;
            else if (I === ")") G = !1;
            else if (I === ";")
                if (G);
                else X();
            else if (I === `
`) X()
        }
        return PTA.trim(J)
    }
    G02.exports = Ct3
});
