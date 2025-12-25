function p0(A, Q, B, G) {
    if (B === "a" && !G) throw TypeError("Private accessor was defined without a getter");
    if (typeof Q === "function" ? A !== Q || !G : !Q.has(A)) throw TypeError("Cannot read private member from an object whose class did not declare it");
    return B === "m" ? G : B === "a" ? G.call(A) : G ? G.value : Q.get(A)
}
