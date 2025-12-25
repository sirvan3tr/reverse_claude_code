function NX1(A) {
    if (A instanceof DX) return A.message || X_;
    if (!(A instanceof Error)) return String(A);
    let B = hF0(A).filter(Boolean).join(`
`).trim() || "Command failed with no output";
    if (B.length <= 1e4) return B;
    let G = 5000,
        Z = B.slice(0, G),
        Y = B.slice(-G);
    return `${Z}

... [${B.length-1e4} characters truncated] ...

${Y}`
}

