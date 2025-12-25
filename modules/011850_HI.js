function HI(A) {
    let Q = A / 1024;
    if (Q < 1) return `${A} bytes`;
    if (Q < 1024) return `${Q.toFixed(1).replace(/\.0$/,"")}KB`;
    let B = Q / 1024;
    if (B < 1024) return `${B.toFixed(1).replace(/\.0$/,"")}MB`;
    return `${(B/1024).toFixed(1).replace(/\.0$/,"")}GB`
}

