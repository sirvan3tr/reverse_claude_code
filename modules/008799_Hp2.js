async function Hp2(A, Q) {
    let B = await Vp2(A, Q);
    if (!B) return !1;
    let G = () => {
        try {
            B()
        } catch {}
    };
    return process.on("exit", G), process.on("SIGINT", G), process.on("SIGTERM", G), !0
}
