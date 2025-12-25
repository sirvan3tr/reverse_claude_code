var tG2 = U((LIZ, sG2) => {
    var nG2 = (A, Q) => (...B) => {
            return `\x1B[${A(...B)+Q}m`
        },
        aG2 = (A, Q) => (...B) => {
            let G = A(...B);
            return `\x1B[${38+Q};5;${G}m`
        },
        oG2 = (A, Q) => (...B) => {
            let G = A(...B);
            return `\x1B[${38+Q};2;${G[0]};${G[1]};${G[2]}m`
        },
        M71 = (A) => A,
        rG2 = (A, Q, B) => [A, Q, B],
        RKA = (A, Q, B) => {
            Object.defineProperty(A, Q, {
                get: () => {
                    let G = B();
                    return Object.defineProperty(A, Q, {
                        value: G,
                        enumerable: !0,
                        configurable: !0
                    }), G
                },
                enumerable: !0,
                configurable: !0
            })
        },
        UY0, _KA = (A, Q, B, G) => {
            if (UY0 === void 0) UY0 = Di1();
            let Z = G ? 10 : 0,
                Y = {};
            for (let [J, X] of Object.entries(UY0)) {
                let I = J === "ansi16" ? "ansi" : J;
                if (J === Q) Y[I] = A(B, Z);
                else if (typeof X === "object") Y[I] = A(X[Q], Z)
            }
            return Y
        };

    function $J5() {
        let A = new Map,
            Q = {
                modifier: {
                    reset: [0, 0],
                    bold: [1, 22],
                    dim: [2, 22],
                    italic: [3, 23],
                    underline: [4, 24],
                    inverse: [7, 27],
                    hidden: [8, 28],
                    strikethrough: [9, 29]
                },
                color: {
                    black: [30, 39],
                    red: [31, 39],
                    green: [32, 39],
                    yellow: [33, 39],
                    blue: [34, 39],
                    magenta: [35, 39],
                    cyan: [36, 39],
                    white: [37, 39],
                    blackBright: [90, 39],
                    redBright: [91, 39],
                    greenBright: [92, 39],
                    yellowBright: [93, 39],
                    blueBright: [94, 39],
                    magentaBright: [95, 39],
                    cyanBright: [96, 39],
                    whiteBright: [97, 39]
                },
                bgColor: {
                    bgBlack: [40, 49],
                    bgRed: [41, 49],
                    bgGreen: [42, 49],
                    bgYellow: [43, 49],
                    bgBlue: [44, 49],
                    bgMagenta: [45, 49],
                    bgCyan: [46, 49],
                    bgWhite: [47, 49],
                    bgBlackBright: [100, 49],
                    bgRedBright: [101, 49],
                    bgGreenBright: [102, 49],
                    bgYellowBright: [103, 49],
                    bgBlueBright: [104, 49],
                    bgMagentaBright: [105, 49],
                    bgCyanBright: [106, 49],
                    bgWhiteBright: [107, 49]
                }
            };
        Q.color.gray = Q.color.blackBright, Q.bgColor.bgGray = Q.bgColor.bgBlackBright, Q.color.grey = Q.color.blackBright, Q.bgColor.bgGrey = Q.bgColor.bgBlackBright;
        for (let [B, G] of Object.entries(Q)) {
            for (let [Z, Y] of Object.entries(G)) Q[Z] = {
                open: `\x1B[${Y[0]}m`,
                close: `\x1B[${Y[1]}m`
            }, G[Z] = Q[Z], A.set(Y[0], Y[1]);
            Object.defineProperty(Q, B, {
                value: G,
                enumerable: !1
            })
        }
        return Object.defineProperty(Q, "codes", {
            value: A,
            enumerable: !1
        }), Q.color.close = "\x1B[39m", Q.bgColor.close = "\x1B[49m", RKA(Q.color, "ansi", () => _KA(nG2, "ansi16", M71, !1)), RKA(Q.color, "ansi256", () => _KA(aG2, "ansi256", M71, !1)), RKA(Q.color, "ansi16m", () => _KA(oG2, "rgb", rG2, !1)), RKA(Q.bgColor, "ansi", () => _KA(nG2, "ansi16", M71, !0)), RKA(Q.bgColor, "ansi256", () => _KA(aG2, "ansi256", M71, !0)), RKA(Q.bgColor, "ansi16m", () => _KA(oG2, "rgb", rG2, !0)), Q
    }
    Object.defineProperty(sG2, "exports", {
        enumerable: !0,
        get: $J5
    })
});
