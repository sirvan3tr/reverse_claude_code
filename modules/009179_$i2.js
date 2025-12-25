function $i2(A) {
    let Q = Ci2(),
        [B, G] = QK1.useState(Q.getCurrentState());
    return QK1.useEffect(() => {
        if (!A) return;
        let Z = Ci2(),
            Y = () => G(Z.getCurrentState()),
            J = Z.subscribe(Y);
        return G(J), () => {
            Z.unsubscribe(Y)
        }
    }, [A]), A ? B : !0
}
