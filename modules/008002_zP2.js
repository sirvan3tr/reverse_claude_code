function zP2({
    filePath: A,
    structuredPatch: Q,
    originalFile: B
}, G, {
    style: Z,
    verbose: Y
}) {
    if (!Y && A.startsWith(Hw())) return KJ.createElement(k0, null, KJ.createElement(C, {
        dimColor: !0
    }, "/plan to preview"));
    return KJ.createElement(H71, {
        filePath: A,
        structuredPatch: Q,
        firstLine: B.split(`
`)[0] ?? null,
        style: Z,
        verbose: Y
    })
}

