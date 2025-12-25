function UC9(A) {
    var Q = typeof A;
    return Q == "string" || Q == "number" || Q == "symbol" || Q == "boolean" ? A !== "__proto__" : A === null
}
