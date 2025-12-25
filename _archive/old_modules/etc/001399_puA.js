async function puA(A, Q) {
    return new Promise((B) => {
        let G = !1,
            Z, Y = (J) => {
                if (G) return;
                G = !0, Z && clearTimeout(Z), B(J || null)
            };
        if (Q) Z = setTimeout(() => Y(), Q);
        A.then((J) => Y(J)).catch(() => Y())
    })
}
