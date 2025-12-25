function J72({
    patch: A,
    dim: Q,
    width: B
}) {
    let [G] = A2(), Z = Y72.useMemo(() => d55(A.lines, A.oldStart, B, Q, G), [A.lines, A.oldStart, B, Q, G]);
    return vF.createElement(T, {
        flexDirection: "column",
        flexGrow: 1
    }, Z.map((Y, J) => vF.createElement(T, {
        key: J
    }, Y)))
}

