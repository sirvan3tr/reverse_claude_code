function $zA(A, Q) {
    return function() {
        return A.apply(Q, arguments)
    }
}

