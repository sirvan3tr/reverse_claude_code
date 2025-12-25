function _V(A) {
    return {
        Authorization: `Bearer ${A}`,
        "Content-Type": "application/json",
        "anthropic-version": "2023-06-01"
    }
}
