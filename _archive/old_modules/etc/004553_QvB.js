function QvB(A) {
    return A.status === 401 && A.headers.has("WWW-Authenticate")
}
