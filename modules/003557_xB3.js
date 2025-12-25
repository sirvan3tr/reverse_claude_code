function xB3(A, Q) {
    return A.name === Q || (A.aliases?.includes(Q) ?? !1)
}

