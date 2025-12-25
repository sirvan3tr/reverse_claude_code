function GKB(A, Q) {
    let B = Ae8(A),
        G = {
            ...Q
        },
        Z = 0;
    while (Z < B.length) {
        let Y = B[Z],
            J = Y.value ?? 0;
        if (J === 0) {
            G = MYA(), Z++;
            continue
        }
        if (J === 1) {
            G.bold = !0, Z++;
            continue
        }
        if (J === 2) {
            G.dim = !0, Z++;
            continue
        }
        if (J === 3) {
            G.italic = !0, Z++;
            continue
        }
        if (J === 4) {
            G.underline = Y.colon ? et8[Y.subparams[0]] ?? "single" : "single", Z++;
            continue
        }
        if (J === 5 || J === 6) {
            G.blink = !0, Z++;
            continue
        }
        if (J === 7) {
            G.inverse = !0, Z++;
            continue
        }
        if (J === 8) {
            G.hidden = !0, Z++;
            continue
        }
        if (J === 9) {
            G.strikethrough = !0, Z++;
            continue
        }
        if (J === 21) {
            G.underline = "double", Z++;
            continue
        }
        if (J === 22) {
            G.bold = !1, G.dim = !1, Z++;
            continue
        }
        if (J === 23) {
            G.italic = !1, Z++;
            continue
        }
        if (J === 24) {
            G.underline = "none", Z++;
            continue
        }
        if (J === 25) {
            G.blink = !1, Z++;
            continue
        }
        if (J === 27) {
            G.inverse = !1, Z++;
            continue
        }
        if (J === 28) {
            G.hidden = !1, Z++;
            continue
        }
        if (J === 29) {
            G.strikethrough = !1, Z++;
            continue
        }
        if (J === 53) {
            G.overline = !0, Z++;
            continue
        }
        if (J === 55) {
            G.overline = !1, Z++;
            continue
        }
        if (J >= 30 && J <= 37) {
            G.fg = {
                type: "named",
                name: FeA[J - 30]
            }, Z++;
            continue
        }
        if (J === 39) {
            G.fg = {
                type: "default"
            }, Z++;
            continue
        }
        if (J >= 40 && J <= 47) {
            G.bg = {
                type: "named",
                name: FeA[J - 40]
            }, Z++;
            continue
        }
        if (J === 49) {
            G.bg = {
                type: "default"
            }, Z++;
            continue
        }
        if (J >= 90 && J <= 97) {
            G.fg = {
                type: "named",
                name: FeA[J - 90 + 8]
            }, Z++;
            continue
        }
        if (J >= 100 && J <= 107) {
            G.bg = {
                type: "named",
                name: FeA[J - 100 + 8]
            }, Z++;
            continue
        }
        if (J === 38) {
            let X = bl1(B, Z);
            if (X) {
                G.fg = "index" in X ? {
                    type: "indexed",
                    index: X.index
                } : {
                    type: "rgb",
                    ...X
                }, Z += Y.colon ? 1 : ("index" in X) ? 3 : 5;
                continue
            }
        }
        if (J === 48) {
            let X = bl1(B, Z);
            if (X) {
                G.bg = "index" in X ? {
                    type: "indexed",
                    index: X.index
                } : {
                    type: "rgb",
                    ...X
                }, Z += Y.colon ? 1 : ("index" in X) ? 3 : 5;
                continue
            }
        }
        if (J === 58) {
            let X = bl1(B, Z);
            if (X) {
                G.underlineColor = "index" in X ? {
                    type: "indexed",
                    index: X.index
                } : {
                    type: "rgb",
                    ...X
                }, Z += Y.colon ? 1 : ("index" in X) ? 3 : 5;
                continue
            }
        }
        if (J === 59) {
            G.underlineColor = {
                type: "default"
            }, Z++;
            continue
        }
        Z++
    }
    return G
}
