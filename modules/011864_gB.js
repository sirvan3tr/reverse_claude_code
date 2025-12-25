function gB(A) {
    if (A === "policySettings") {
        let G = LV0();
        if (G && Object.keys(G).length > 0) return G
    }
    let Q = PC(A);
    if (!Q) return null;
    let {
        settings: B
    } = kM0(Q);
    return B
}

