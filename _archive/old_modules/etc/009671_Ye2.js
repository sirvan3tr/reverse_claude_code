async function Ye2({
    getAppState: A,
    setAppState: Q,
    executeInput: B
}) {
    let G = await tY2(A, Q);
    if (G.length === 0) return {
        processed: !1
    };
    let Z = [],
        Y = {},
        J = 1;
    for (let I of G)
        if (typeof I.value === "string") Z.push(I.value);
        else {
            let W = K07(I.value, J);
            Z.push(W.text), Object.assign(Y, W.pastedContents), J = W.nextPasteId
        } let X = Z.join(`
`);
    return await B(X, Y), {
        processed: !0
    }
}
