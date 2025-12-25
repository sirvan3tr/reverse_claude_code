function _w1(A, Q) {
    return Q ? A.replace(/\/?\/$/, "") + "/" + Q.replace(/^\/+/, "") : A
}

