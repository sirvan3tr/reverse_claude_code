function oo2({
    attachment: A,
    verbose: Q
}) {
    if (A.files.length === 0) return null;
    let B = A.files.reduce((Z, Y) => Z + Y.diagnostics.length, 0),
        G = A.files.length;
    if (Q) return hL.default.createElement(T, {
        flexDirection: "column"
    }, A.files.map((Z, Y) => hL.default.createElement(hL.default.Fragment, {
        key: Y
    }, hL.default.createElement(k0, null, hL.default.createElement(C, {
        dimColor: !0,
        wrap: "wrap"
    }, hL.default.createElement(C, {
        bold: !0
    }, SA7(t1(), Z.uri.replace("file://", "").replace("_claude_fs_right:", ""))), " ", hL.default.createElement(C, {
        dimColor: !0
    }, Z.uri.startsWith("file://") ? "(file://)" : Z.uri.startsWith("_claude_fs_right:") ? "(claude_fs_right)" : `(${Z.uri.split(":")[0]})`), ":")), Z.diagnostics.map((J, X) => hL.default.createElement(k0, {
        key: X
    }, hL.default.createElement(C, {
        dimColor: !0,
        wrap: "wrap"
    }, "  ", MP.getSeveritySymbol(J.severity), " [Line ", J.range.start.line + 1, ":", J.range.start.character + 1, "] ", J.message, J.code ? ` [${J.code}]` : "", J.source ? ` (${J.source})` : ""))))));
    else return hL.default.createElement(k0, null, hL.default.createElement(C, {
        dimColor: !0,
        wrap: "wrap"
    }, "Found ", hL.default.createElement(C, {
        bold: !0
    }, B), " new diagnostic", " ", B === 1 ? "issue" : "issues", " in ", G, " ", G === 1 ? "file" : "files", " (ctrl+o to expand)"))
}
