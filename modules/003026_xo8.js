function xo8(A) {
    for (let Q of A) {
        let B = Q.codePointAt(0);
        if (B >= 127744 && B <= 129791) return !0;
        if (B >= 9728 && B <= 10175) return !0;
        if (B >= 127462 && B <= 127487) return !0;
        if (B >= 65024 && B <= 65039) return !0;
        if (B === 8205) return !0
    }
    return !1
}

