function eX(A, Q) {
    if (!A.existsSync(Q)) return {
        resolvedPath: Q,
        isSymlink: !1
    };
    try {
        let B = A.realpathSync(Q);
        return {
            resolvedPath: B,
            isSymlink: B !== Q
        }
    } catch (B) {
        return {
            resolvedPath: Q,
            isSymlink: !1
        }
    }
}

