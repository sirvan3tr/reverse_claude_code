var io8, fJB, HtA = (A) => `${fJB[0]}[${A}m`,
    bJB = (A, Q, B) => {
        let G = [];
        A = [...A];
        for (let Z of A) {
            let Y = Z;
            if (Z.includes(";")) Z = Z.split(";")[0][0] + "0";
            let J = JW.codes.get(Number.parseInt(Z, 10));
            if (J) {
                let X = A.indexOf(J.toString());
                if (X === -1) G.push(HtA(Q ? J : Y));
                else A.splice(X, 1)
            } else if (Q) {
                G.push(HtA(0));
                break
            } else G.push(HtA(Y))
        }
        if (Q) {
            if (G = G.filter((Z, Y) => G.indexOf(Z) === Y), B !== void 0) {
                let Z = HtA(JW.codes.get(Number.parseInt(B, 10)));
                G = G.reduce((Y, J) => J === Z ? [J, ...Y] : [...Y, J], [])
            }
        }
        return G.join("")
    };
