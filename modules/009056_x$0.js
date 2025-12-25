function x$0(A) {
    let {
        displayText: Q,
        mode: B,
        hasAtPrefix: G,
        needsQuotes: Z,
        isQuoted: Y,
        isComplete: J
    } = A, X = J ? " " : "";
    if (Y || Z) return B === "bash" ? `"${Q}"${X}` : `@"${Q}"${X}`;
    else if (G) return B === "bash" ? `${Q}${X}` : `@${Q}${X}`;
    else return Q
}

