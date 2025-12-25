function WIQ(A) {
    let Q = IIQ();
    if (!Q) return A;
    let B = new globalThis.Headers(A);
    return Object.entries(Q).forEach(([G, Z]) => {
        if (Z !== void 0) B.set(G, Z)
    }), B
}

