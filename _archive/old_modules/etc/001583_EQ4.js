var EQ4, BQQ = (A) => {
    let Q = {},
        B, G, Z;
    return A && A.split(`
`).forEach(function(J) {
        if (Z = J.indexOf(":"), B = J.substring(0, Z).trim().toLowerCase(), G = J.substring(Z + 1).trim(), !B || Q[B] && EQ4[B]) return;
        if (B === "set-cookie")
            if (Q[B]) Q[B].push(G);
            else Q[B] = [G];
        else Q[B] = Q[B] ? Q[B] + ", " + G : G
    }), Q
};
