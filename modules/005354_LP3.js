function LP3(A) {
    var Q = NP3(A, "string");
    return typeof Q == "symbol" ? Q : Q + ""
}

