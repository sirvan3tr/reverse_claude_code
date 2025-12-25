function Q19(A) {
    return A instanceof Date || typeof A === "object" && Object.prototype.toString.call(A) === "[object Date]"
}
