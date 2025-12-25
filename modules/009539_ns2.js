function ns2({
    input: A,
    pastedContents: Q,
    onInputChange: B,
    setCursorOffset: G,
    setPastedContents: Z
}) {
    let [Y, J] = vkA.useState(!1);
    vkA.useEffect(() => {
        if (Y) return;
        if (A.length <= 1e4) return;
        let {
            newInput: X,
            newPastedContents: I
        } = ls2(A, Q);
        B(X), G(X.length), Z(I), J(!0)
    }, [A, Y, Q, B, Z, G]), vkA.useEffect(() => {
        if (A === "") J(!1)
    }, [A])
}
