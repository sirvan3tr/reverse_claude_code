function b9() {
    let [A, Q] = qL.useState(0), {
        isConnected: B
    } = _V0();
    return s7(() => {
        Q((Z) => (Z + 1) % SM2.length)
    }, 120), D2.createElement(T, {
        flexWrap: "wrap",
        height: 1,
        width: 2
    }, D2.createElement(C, {
        color: B === !1 ? "inactive" : "text"
    }, SM2[A]))
}

