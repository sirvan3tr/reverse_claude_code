function w$1(A) {
    return BuA(A) && A.writable !== !1 && typeof A._write === "function" && typeof A._writableState === "object"
}
