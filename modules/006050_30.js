function _30(A) {
    return A instanceof Error ? "errors" in A && Array.isArray(A.errors) ? A.errors.map(_30).join(", ") : ("cause" in A) && A.cause instanceof Error ? `${A}: ${_30(A.cause)}` : A.message : `${A}`
}

