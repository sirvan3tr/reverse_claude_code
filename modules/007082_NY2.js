function NY2(A) {
    try {
        A = encodeURI(A).replace(w$.percentDecode, "%")
    } catch {
        return null
    }
    return A
}

