function qc2(A, Q) {
    let B = A.userFacingName(),
        G = Q ? ` (${Q})` : "";
    return {
        id: Yr5(A),
        displayText: `/${B}${G}`,
        description: A.description + (A.type === "prompt" && A.argNames?.length ? ` (arguments: ${A.argNames.join(", ")})` : ""),
        metadata: A
    }
}

