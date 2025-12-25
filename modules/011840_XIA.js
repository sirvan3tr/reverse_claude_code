function XIA(A) {
    return A.replace(/^\t+/gm, (Q) => "  ".repeat(Q.length))
}

