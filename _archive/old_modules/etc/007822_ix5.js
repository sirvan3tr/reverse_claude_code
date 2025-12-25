async function ix5() {
    let A = await Om.getNewDiagnostics();
    if (A.length === 0) return [];
    return [{
        type: "diagnostics",
        files: A,
        isNew: !0
    }]
}
