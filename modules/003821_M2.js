function M2(A, Q, B, G, Z) {
    if (G === "m") throw TypeError("Private method is not writable");
    if (G === "a" && !Z) throw TypeError("Private accessor was defined without a setter");
    if (typeof Q === "function" ? A !== Q || !Z : !Q.has(A)) throw TypeError("Cannot write private member to an object whose class did not declare it");
    return G === "a" ? Z.call(A, B) : Z ? Z.value = B : Q.set(A, B), B
}

