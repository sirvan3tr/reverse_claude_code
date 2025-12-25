function gV1(A, Q) {
    let B = VbA(A.uri, Q),
        G = A.range.start.line + 1,
        Z = A.range.start.character + 1;
    return `${B}:${G}:${Z}`
}

