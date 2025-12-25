function _12(A) {
    let Q = A.trim(),
        B = Q.split(/\s+/)[0]?.toLowerCase();
    if (!B) return;
    if (B === "npx" || B === "bunx") {
        let G = Q.split(/\s+/)[1]?.toLowerCase();
        if (G && G in _50) return _50[G]
    }
    return _50[B]
}

