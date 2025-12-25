function d$0({
    suggestions: A,
    selectedSuggestion: Q
}) {
    let {
        rows: B
    } = KB(), G = Math.min(10, Math.max(1, B - 3)), Z = (W) => {
        return Math.max(...W.map((K) => K.displayText.length)) + 5
    };
    if (A.length === 0) return null;
    let Y = Z(A),
        J = Math.max(0, Math.min(Q - Math.floor(G / 2), A.length - G)),
        X = Math.min(J + G, A.length),
        I = A.slice(J, X);
    return S$.createElement(T, {
        flexDirection: "column"
    }, I.map((W) => S$.createElement(cs5, {
        key: W.id,
        item: W,
        maxColumnWidth: Y,
        isSelected: W.id === A[Q]?.id
    })))
}
