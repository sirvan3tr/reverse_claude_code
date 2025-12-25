function LY2(A, Q) {
    let B = A.replace(w$.findPipe, (Y, J, X) => {
            let I = !1,
                W = J;
            while (--W >= 0 && X[W] === "\\") I = !I;
            if (I) return "|";
            else return " |"
        }),
        G = B.split(w$.splitPipe),
        Z = 0;
    if (!G[0].trim()) G.shift();
    if (G.length > 0 && !G.at(-1)?.trim()) G.pop();
    if (Q)
        if (G.length > Q) G.splice(Q);
        else
            while (G.length < Q) G.push("");
    for (; Z < G.length; Z++) G[Z] = G[Z].trim().replace(w$.slashPipe, "|");
    return G
}

