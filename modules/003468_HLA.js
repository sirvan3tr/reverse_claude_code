function HLA(A) {
    let {
        originalWidth: Q,
        originalHeight: B,
        displayWidth: G,
        displayHeight: Z
    } = A;
    if (!Q || !B || !G || !Z || G <= 0 || Z <= 0) return null;
    if (Q === G && B === Z) return null;
    let Y = Q / G;
    return `[Image: original ${Q}x${B}, displayed at ${G}x${Z}. Multiply coordinates by ${Y.toFixed(2)} to map to original image.]`
}
