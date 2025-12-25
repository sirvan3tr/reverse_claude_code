async function Lo5(A) {
    let Q = Math.ceil(A / ep2) * ep2;
    if (H4A && xW1 >= Q) return H4A;
    if (H4A) await H4A;
    xW1 = Q, H4A = (async () => {
        let B = [],
            G = 0;
        for await (let Z of BFB()) if (B.push(Z), G++, G >= xW1) break;
        return B
    })();
    try {
        return await H4A
    } finally {
        H4A = null, xW1 = 0
    }
}

