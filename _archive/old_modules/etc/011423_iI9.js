var iI9 = U((AD1) => {
    (function(A) {
        A.black = "\x1B[30m", A.red = "\x1B[31m", A.green = "\x1B[32m", A.yellow = "\x1B[33m", A.blue = "\x1B[34m", A.magenta = "\x1B[35m", A.cyan = "\x1B[36m", A.lightgray = "\x1B[37m", A.default = "\x1B[39m", A.darkgray = "\x1B[90m", A.lightred = "\x1B[91m", A.lightgreen = "\x1B[92m", A.lightyellow = "\x1B[93m", A.lightblue = "\x1B[94m", A.lightmagenta = "\x1B[95m", A.lightcyan = "\x1B[96m", A.white = "\x1B[97m", A.reset = "\x1B[0m";

        function Q(B, G) {
            return G === void 0 ? B : G + B + A.reset
        }
        A.colored = Q, A.plot = function(B, G = void 0) {
            if (typeof B[0] == "number") B = [B];
            G = typeof G < "u" ? G : {};
            let Z = typeof G.min < "u" ? G.min : B[0][0],
                Y = typeof G.max < "u" ? G.max : B[0][0];
            for (let M = 0; M < B.length; M++)
                for (let R = 0; R < B[M].length; R++) Z = Math.min(Z, B[M][R]), Y = Math.max(Y, B[M][R]);
            let J = ["┼", "┤", "╶", "╴", "─", "╰", "╭", "╮", "╯", "│"],
                X = Math.abs(Y - Z),
                I = typeof G.offset < "u" ? G.offset : 3,
                W = typeof G.padding < "u" ? G.padding : "           ",
                K = typeof G.height < "u" ? G.height : X,
                V = typeof G.colors < "u" ? G.colors : [],
                H = X !== 0 ? K / X : 1,
                D = Math.round(Z * H),
                F = Math.round(Y * H),
                E = Math.abs(F - D),
                z = 0;
            for (let M = 0; M < B.length; M++) z = Math.max(z, B[M].length);
            z = z + I;
            let $ = typeof G.symbols < "u" ? G.symbols : J,
                L = typeof G.format < "u" ? G.format : function(M) {
                    return (W + M.toFixed(2)).slice(-W.length)
                },
                N = Array(E + 1);
            for (let M = 0; M <= E; M++) {
                N[M] = Array(z);
                for (let R = 0; R < z; R++) N[M][R] = " "
            }
            for (let M = D; M <= F; ++M) {
                let R = L(E > 0 ? Y - (M - D) * X / E : M, M - D);
                N[M - D][Math.max(I - R.length, 0)] = R, N[M - D][I - 1] = M == 0 ? $[0] : $[1]
            }
            for (let M = 0; M < B.length; M++) {
                let R = V[M % V.length],
                    j = Math.round(B[M][0] * H) - D;
                N[E - j][I - 1] = Q($[0], R);
                for (let P = 0; P < B[M].length - 1; P++) {
                    let b = Math.round(B[M][P + 0] * H) - D,
                        S = Math.round(B[M][P + 1] * H) - D;
                    if (b == S) N[E - b][P + I] = Q($[4], R);
                    else {
                        N[E - S][P + I] = Q(b > S ? $[5] : $[6], R), N[E - b][P + I] = Q(b > S ? $[7] : $[8], R);
                        let u = Math.min(b, S),
                            g = Math.max(b, S);
                        for (let s = u + 1; s < g; s++) N[E - s][P + I] = Q($[9], R)
                    }
                }
            }
            return N.map(function(M) {
                return M.join("")
            }).join(`
`)
        }
    })(typeof AD1 > "u" ? AD1.asciichart = {} : AD1)
});
