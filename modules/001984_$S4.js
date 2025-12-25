function $S4(A) {
    if (A === 0) return !1;
    return {
        level: A,
        hasBasic: !0,
        has256: A >= 2,
        has16m: A >= 3
    }
}

