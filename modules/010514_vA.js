function _vA(A) {
    let Q = new RegExp(`<(${G97.join("|")})>.*?</\\1>
?`, "gs");
    return A.replace(Q, "").trim()
}

