function sw1(A) {
    return function(B) {
        return A.apply(null, B)
    }
}

