function W14(A) {
    return !!(A && pq(A.append) && A[Symbol.toStringTag] === "FormData" && A[Symbol.iterator])
}
