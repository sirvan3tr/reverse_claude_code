var PK2 = U((TK2) => {
    var jG1 = TK2;
    jG1.length = function(Q) {
        var B = Q.length;
        if (!B) return 0;
        var G = 0;
        while (--B % 4 > 1 && Q.charAt(B) === "=") ++G;
        return Math.ceil(Q.length * 3) / 4 - G
    };
    var JVA = Array(64),
        jK2 = Array(123);
    for (rR = 0; rR < 64;) jK2[JVA[rR] = rR < 26 ? rR + 65 : rR < 52 ? rR + 71 : rR < 62 ? rR - 4 : rR - 59 | 43] = rR++;
    var rR;
    jG1.encode = function(Q, B, G) {
        var Z = null,
            Y = [],
            J = 0,
            X = 0,
            I;
        while (B < G) {
            var W = Q[B++];
            switch (X) {
                case 0:
                    Y[J++] = JVA[W >> 2], I = (W & 3) << 4, X = 1;
                    break;
                case 1:
                    Y[J++] = JVA[I | W >> 4], I = (W & 15) << 2, X = 2;
                    break;
                case 2:
                    Y[J++] = JVA[I | W >> 6], Y[J++] = JVA[W & 63], X = 0;
                    break
            }
            if (J > 8191)(Z || (Z = [])).push(String.fromCharCode.apply(String, Y)), J = 0
        }
        if (X) {
            if (Y[J++] = JVA[I], Y[J++] = 61, X === 1) Y[J++] = 61
        }
        if (Z) {
            if (J) Z.push(String.fromCharCode.apply(String, Y.slice(0, J)));
            return Z.join("")
        }
        return String.fromCharCode.apply(String, Y.slice(0, J))
    };
    var _K2 = "invalid encoding";
    jG1.decode = function(Q, B, G) {
        var Z = G,
            Y = 0,
            J;
        for (var X = 0; X < Q.length;) {
            var I = Q.charCodeAt(X++);
            if (I === 61 && Y > 1) break;
            if ((I = jK2[I]) === void 0) throw Error(_K2);
            switch (Y) {
                case 0:
                    J = I, Y = 1;
                    break;
                case 1:
                    B[G++] = J << 2 | (I & 48) >> 4, J = I, Y = 2;
                    break;
                case 2:
                    B[G++] = (J & 15) << 4 | (I & 60) >> 2, J = I, Y = 3;
                    break;
                case 3:
                    B[G++] = (J & 3) << 6 | I, Y = 0;
                    break
            }
        }
        if (Y === 1) throw Error(_K2);
        return G - Z
    };
    jG1.test = function(Q) {
        return /^(?:[A-Za-z0-9+/]{4})*(?:[A-Za-z0-9+/]{2}==|[A-Za-z0-9+/]{3}=)?$/.test(Q)
    }
});
