function tb(A, Q) {
    let B = r9(),
        G = () => {
            B.abort()
        };
    A.addEventListener("abort", G), Q?.addEventListener("abort", G);
    let Z = () => {
        A.removeEventListener("abort", G), Q?.removeEventListener("abort", G)
    };
    return {
        signal: B.signal,
        cleanup: Z
    }
}
