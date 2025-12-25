function aIB(A, Q, B) {
    if (Q !== B) return A.push({
        type: "hyperlink",
        uri: B ?? ""
    }), B;
    return Q
}

