var e0Q = O(() => {
    o0Q();
    Ew1();
    s0Q = {
        DIGIT: r0Q,
        ALPHA: $w1,
        ALPHA_DIGIT: $w1 + $w1.toUpperCase() + r0Q
    }, t0Q = {
        isNode: !0,
        classes: {
            URLSearchParams: a0Q,
            FormData: $mA,
            Blob: typeof Blob < "u" && Blob || null
        },
        ALPHABET: s0Q,
        generateString: XQ4,
        protocols: ["http", "https", "file", "data"]
    }
});
