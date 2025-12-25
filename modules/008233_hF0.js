function hF0(A) {
    if (A instanceof ux) return [`Exit code ${A.code}`, A.interrupted ? X_ : "", A.stderr, A.stdout];
    let Q = [A.message];
    if ("stderr" in A && typeof A.stderr === "string") Q.push(A.stderr);
    if ("stdout" in A && typeof A.stdout === "string") Q.push(A.stdout);
    return Q
}

