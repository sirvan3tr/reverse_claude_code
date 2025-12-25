function fmA(A, Q) {
    return A.substring(0, Q.offset) + Q.content + A.substring(Q.offset + Q.length)
}
