function ue0(A, Q) {
    let B, G;
    try {
        B = new URL(A), G = new URL(Q)
    } catch (Z) {
        return console.error(`Unable to merge query strings: ${Z}`), Q
    }
    return B.searchParams.forEach((Z, Y) => {
        if (G.searchParams.has(Y)) return;
        G.searchParams.set(Y, Z)
    }), G.toString()
}

