function Sv2({
    diffStats: A
}) {
    if (!A || !A.filesChanged) return;
    return g0.createElement(g0.Fragment, null, g0.createElement(C, {
        color: "diffAddedWord"
    }, "+", A.insertions, " "), g0.createElement(C, {
        color: "diffRemovedWord"
    }, "-", A.deletions))
}

