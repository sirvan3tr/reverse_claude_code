function wiQ(A, Q) {
    let B = qC(A);
    if (!Q || Q.length === 0) return B;
    if (zB()) return console.warn("Warning: Custom betas are only available for API key users. Ignoring provided betas."), B;
    let G = [];
    for (let Z of Q)
        if ($iQ.includes(Z)) G.push(Z);
        else console.warn(`Warning: Beta header '${Z}' is not allowed. Only the following betas are supported: ${$iQ.join(", ")}`);
    return [...B, ...G.filter((Z) => !B.includes(Z))]
}

