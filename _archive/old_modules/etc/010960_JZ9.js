var JZ9 = U(($57) => {
    var F57 = fbA(),
        E57 = {
            WW: " ",
            WB: "▄",
            BB: "█",
            BW: "▀"
        },
        z57 = {
            BB: " ",
            BW: "▄",
            WW: "█",
            WB: "▀"
        };

    function C57(A, Q, B) {
        if (A && Q) return B.BB;
        if (A && !Q) return B.BW;
        if (!A && Q) return B.WB;
        return B.WW
    }
    $57.render = function(A, Q, B) {
        let G = F57.getOptions(Q),
            Z = E57;
        if (G.color.dark.hex === "#ffffff" || G.color.light.hex === "#000000") Z = z57;
        let Y = A.modules.size,
            J = A.modules.data,
            X = "",
            I = Array(Y + G.margin * 2 + 1).join(Z.WW);
        I = Array(G.margin / 2 + 1).join(I + `
`);
        let W = Array(G.margin + 1).join(Z.WW);
        X += I;
        for (let K = 0; K < Y; K += 2) {
            X += W;
            for (let V = 0; V < Y; V++) {
                let H = J[K * Y + V],
                    D = J[(K + 1) * Y + V];
                X += C57(H, D, Z)
            }
            X += W + `
`
        }
        if (X += I.slice(0, -1), typeof B === "function") B(null, X);
        return X
    };
    $57.renderToFile = function(Q, B, G, Z) {
        if (typeof Z > "u") Z = G, G = void 0;
        let Y = LA("fs"),
            J = $57.render(B, G);
        Y.writeFile(Q, J, Z)
    }
});
