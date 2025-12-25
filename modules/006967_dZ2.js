function dZ2({
    mode: A = "files_with_matches",
    filenames: Q,
    numFiles: B,
    content: G,
    numLines: Z,
    numMatches: Y
}, J, {
    verbose: X
}) {
    if (A === "content") return hK.default.createElement(TY0, {
        count: Z ?? 0,
        countLabel: "lines",
        content: G,
        verbose: X
    });
    if (A === "count") return hK.default.createElement(TY0, {
        count: Y ?? 0,
        countLabel: "matches",
        secondaryCount: B,
        secondaryLabel: "files",
        content: G,
        verbose: X
    });
    let I = Q.map((W) => W).join(`
`);
    return hK.default.createElement(TY0, {
        count: B,
        countLabel: "files",
        content: I,
        verbose: X
    })
}

