function Nt1(A) {
    pSB = A, wt1 = [], qt1 = [];
    let Q = /\*/g,
        B = A.split(",").map((G) => G.trim().replace(Q, ".*?"));
    for (let G of B)
        if (G.startsWith("-")) qt1.push(new RegExp(`^${G.substr(1)}$`));
        else wt1.push(new RegExp(`^${G}$`));
    for (let G of kQ1) G.enabled = Lt1(G.namespace)
}

