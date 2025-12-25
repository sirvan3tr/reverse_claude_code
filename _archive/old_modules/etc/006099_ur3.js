function ur3(A, Q) {
    return !A || A.status >= 400 && A.status < 500 && Q !== "/"
}
