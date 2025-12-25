function VH9(A, Q) {
    let [B, G] = lD1.useState(!1);
    return lD1.useEffect(() => {
        G(!1);
        let Z = setTimeout(() => {
            G(!0)
        }, A);
        return () => clearTimeout(Z)
    }, [A, Q]), B
}
