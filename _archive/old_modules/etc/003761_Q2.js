function Q2(A, Q) {
    let B = rYA(),
        G = RLA({
            issueData: Q,
            data: A.data,
            path: A.path,
            errorMaps: [A.common.contextualErrorMap, A.schemaErrorMap, B, B === vg ? void 0 : vg].filter((Z) => !!Z)
        });
    A.common.issues.push(G)
}
