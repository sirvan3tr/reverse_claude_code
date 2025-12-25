function Wp0(A, Q, B, G, Z = !1) {
    let {
        rgPath: Y,
        rgArgs: J
    } = _3A(), X = Z || Hp0 ? ["-j", "1"] : [];
    return Fc9(Y, [...J, ...X, ...A, Q], {
        maxBuffer: Cc9,
        signal: B,
        timeout: kQ() === "wsl" ? 60000 : 1e4
    }, G)
}
