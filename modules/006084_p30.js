async function p30(A, Q, B = fetch) {
    try {
        return await B(A, {
            headers: Q
        })
    } catch (G) {
        if (G instanceof TypeError)
            if (Q) return p30(A, void 0, B);
            else return;
        throw G
    }
}

