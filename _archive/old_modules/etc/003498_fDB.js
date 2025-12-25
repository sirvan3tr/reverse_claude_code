function fDB({
    children: A
}) {
    let {
        marker: Q
    } = oU.useContext(bDB), B = 0;
    for (let Z of oU.default.Children.toArray(A)) {
        if (!oU.isValidElement(Z) || Z.type !== GA1) continue;
        B++
    }
    let G = String(B).length;
    return oU.default.createElement(T, {
        flexDirection: "column"
    }, oU.default.Children.map(A, (Z, Y) => {
        if (!oU.isValidElement(Z) || Z.type !== GA1) return Z;
        let J = `${String(Y+1).padStart(G)}.`,
            X = `${Q}${J}`;
        return oU.default.createElement(bDB.Provider, {
            value: {
                marker: X
            }
        }, oU.default.createElement(IB3.Provider, {
            value: {
                marker: X
            }
        }, Z))
    }))
}
