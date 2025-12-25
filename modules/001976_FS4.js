function FS4() {
    let A = new Map;
    for (let [Q, B] of Object.entries(yJ)) {
        for (let [G, Z] of Object.entries(B)) yJ[G] = {
            open: `\x1B[${Z[0]}m`,
            close: `\x1B[${Z[1]}m`
        }, B[G] = yJ[G], A.set(Z[0], Z[1]);
        Object.defineProperty(yJ, Q, {
            value: B,
            enumerable: !1
        })
    }
    return Object.defineProperty(yJ, "codes", {
        value: A,
        enumerable: !1
    }), yJ.color.close = "\x1B[39m", yJ.bgColor.close = "\x1B[49m", yJ.color.ansi = fXQ(), yJ.color.ansi256 = hXQ(), yJ.color.ansi16m = gXQ(), yJ.bgColor.ansi = fXQ(10), yJ.bgColor.ansi256 = hXQ(10), yJ.bgColor.ansi16m = gXQ(10), Object.defineProperties(yJ, {
        rgbToAnsi256: {
            value(Q, B, G) {
                if (Q === B && B === G) {
                    if (Q < 8) return 16;
                    if (Q > 248) return 231;
                    return Math.round((Q - 8) / 247 * 24) + 232
                }
                return 16 + 36 * Math.round(Q / 255 * 5) + 6 * Math.round(B / 255 * 5) + Math.round(G / 255 * 5)
            },
            enumerable: !1
        },
        hexToRgb: {
            value(Q) {
                let B = /[a-f\d]{6}|[a-f\d]{3}/i.exec(Q.toString(16));
                if (!B) return [0, 0, 0];
                let [G] = B;
                if (G.length === 3) G = [...G].map((Y) => Y + Y).join("");
                let Z = Number.parseInt(G, 16);
                return [Z >> 16 & 255, Z >> 8 & 255, Z & 255]
            },
            enumerable: !1
        },
        hexToAnsi256: {
            value: (Q) => yJ.rgbToAnsi256(...yJ.hexToRgb(Q)),
            enumerable: !1
        },
        ansi256ToAnsi: {
            value(Q) {
                if (Q < 8) return 30 + Q;
                if (Q < 16) return 90 + (Q - 8);
                let B, G, Z;
                if (Q >= 232) B = ((Q - 232) * 10 + 8) / 255, G = B, Z = B;
                else {
                    Q -= 16;
                    let X = Q % 36;
                    B = Math.floor(Q / 36) / 5, G = Math.floor(X / 6) / 5, Z = X % 6 / 5
                }
                let Y = Math.max(B, G, Z) * 2;
                if (Y === 0) return 30;
                let J = 30 + (Math.round(Z) << 2 | Math.round(G) << 1 | Math.round(B));
                if (Y === 2) J += 60;
                return J
            },
            enumerable: !1
        },
        rgbToAnsi: {
            value: (Q, B, G) => yJ.ansi256ToAnsi(yJ.rgbToAnsi256(Q, B, G)),
            enumerable: !1
        },
        hexToAnsi: {
            value: (Q) => yJ.ansi256ToAnsi(yJ.hexToAnsi256(Q)),
            enumerable: !1
        }
    }), yJ
}
