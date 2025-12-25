function gr2(A) {
    let [Q, B] = ODA.useState(1), [G, Z] = ODA.useState(-1);
    return x1((Y, J) => {
        if (J.escape && G === -1) Z(0)
    }, {
        isActive: A
    }), ODA.useEffect(() => {
        if (!A) {
            Z(-1), B(0);
            return
        }
    }, [A]), ODA.useEffect(() => {
        if (G === -1) return;
        let Y = [1, 0, 1, 2, 2, 1, 0, 0, 0, 1, 2, 2, 1];
        if (G >= Y.length) {
            Z(-1), B(1);
            return
        }
        B(Y[G]);
        let J = setTimeout(() => {
            Z((X) => X + 1)
        }, 60);
        return () => clearTimeout(J)
    }, [G]), Q
}
