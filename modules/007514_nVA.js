function nVA(A, Q = {}) {
    return {
        ...cVA(),
        "span.type": A,
        ...Q
    }
}

