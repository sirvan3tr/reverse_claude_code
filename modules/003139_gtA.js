function gtA(A, Q) {
    let B = [...A];
    for (let G of Q)
        if (G.code === JW.reset.open) B = [];
        else if (ftA.has(G.code)) B = B.filter((Z) => Z.endCode !== G.code);
    else if (G.code === JW.bold.open || G.code === JW.dim.open) {
        if (!B.find((Y) => Y.code === G.code && Y.endCode === G.endCode)) B.push(G)
    } else B = B.filter((Y) => Y.endCode !== G.endCode), B.push(G);
    return B
}
