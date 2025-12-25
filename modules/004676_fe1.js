function fe1(A) {
    if (!A || A.indexOf("=") < 0) return null;
    try {
        let Q = hvB(A),
            B = Object.fromEntries(new URLSearchParams(Q));
        if (B.code || B.ear_jwe || B.error || B.error_description || B.state) return B
    } catch (Q) {
        throw YQ(JQA)
    }
    return null
}

