async function gB7(A, Q, B, G) {
    let Z = Date.now();
    while (Date.now() - Z < B) {
        if (G?.signal.aborted) throw new DX;
        let X = (await Q()).tasks?.[A];
        if (!X) return null;
        if (X.status !== "running" && X.status !== "pending") return X;
        await new Promise((I) => setTimeout(I, 100))
    }
    return (await Q()).tasks?.[A] ?? null
}

