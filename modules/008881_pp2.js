function pp2({
    ideSelection: A,
    mcpClients: Q
}) {
    let B = KDA(Q),
        G = B === "connected" && (A?.filePath || A?.text && A.lineCount > 0);
    if (B === null || !G || !A) return null;
    if (A.text && A.lineCount > 0) return lvA.createElement(C, {
        color: "ide",
        key: "selection-indicator"
    }, "⧉ ", A.lineCount, " ", A.lineCount === 1 ? "line" : "lines", " selected");
    if (A.filePath) return lvA.createElement(C, {
        color: "ide",
        key: "selection-indicator"
    }, "⧉ In ", wo5(A.filePath))
}
