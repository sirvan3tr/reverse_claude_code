function SA4(A) {
    return A !== null && !UzA(A) && A.constructor !== null && !UzA(A.constructor) && pq(A.constructor.isBuffer) && A.constructor.isBuffer(A)
}

