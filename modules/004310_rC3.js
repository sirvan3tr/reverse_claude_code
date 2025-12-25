function rC3(A, Q) {
    return Q !== "Composite" && Q !== "Dictionary" && (typeof A === "string" || typeof A === "number" || typeof A === "boolean" || (Q === null || Q === void 0 ? void 0 : Q.match(/^(Date|DateTime|DateTimeRfc1123|UnixTime|ByteArray|Base64Url)$/i)) !== null || A === void 0 || A === null)
}

