async function Dp2(A, Q, B) {
    let G = await Vp2(A, Q);
    if (!G) return !1;
    try {
        return await B(), !0
    } finally {
        G()
    }
}

