function Nl1({
    children: A,
    initialState: Q
}) {
    let [B, G] = ji.useState(Q), [Z, Y] = ji.useState(null), J = GeA.useMemo(() => ({
        theme: B,
        setTheme: (X) => {
            v9("theme"), d0((I) => ({
                ...I,
                theme: X
            })), G(X), BeA(X), Y(null)
        },
        setPreviewTheme: (X) => {
            Y(X), BeA(X)
        },
        savePreview: () => {
            if (Z !== null) d0((X) => ({
                ...X,
                theme: Z
            })), G(Z), Y(null)
        },
        cancelPreview: () => {
            if (Z !== null) Y(null), BeA(B)
        },
        currentTheme: Z ?? B
    }), [B, Z]);
    return GeA.default.createElement(ql1.Provider, {
        value: J
    }, A)
}

