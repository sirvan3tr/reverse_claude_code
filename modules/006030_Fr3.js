function Fr3(A) {
    if (!A) return {
        supportsFormMode: !1,
        supportsUrlMode: !1
    };
    let Q = A.form !== void 0,
        B = A.url !== void 0;
    return {
        supportsFormMode: Q || !Q && !B,
        supportsUrlMode: B
    }
}
