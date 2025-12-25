function y55(A, Q) {
    return `${T55("sha256").update(A).digest("hex").slice(0,16)}@v${Q}`
}

