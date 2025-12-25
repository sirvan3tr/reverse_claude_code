function _t8(A) {
    if (Ot8.isBuffer(A))
        if (A[0] > 127 && A[1] === void 0) return A[0] -= 128, "\x1B" + String(A);
        else return String(A);
    else if (A !== void 0 && typeof A !== "string") return String(A);
    else if (!A) return "";
    else return A
}

