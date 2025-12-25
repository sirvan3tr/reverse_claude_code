function G4A(A) {
    if (A.length === 0) return [];
    let Q = [];
    for (let B of A) {
        if (!B) continue;
        let G = "",
            Z = !1;
        for (let Y of B) switch (Y) {
            case "(":
                Z = !0, G += Y;
                break;
            case ")":
                Z = !1, G += Y;
                break;
            case ",":
                if (Z) G += Y;
                else {
                    if (G.trim()) Q.push(G.trim());
                    G = ""
                }
                break;
            case " ":
                if (Z) G += Y;
                else if (G.trim()) Q.push(G.trim()), G = "";
                break;
            default:
                G += Y
        }
        if (G.trim()) Q.push(G.trim())
    }
    return Q
}

