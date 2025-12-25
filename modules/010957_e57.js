function e57(A, Q, B) {
    if (typeof A > "u") throw Error("String required as first argument");
    if (typeof B > "u") B = Q, Q = {};
    if (typeof B !== "function")
        if (!o57()) throw Error("Callback required as last argument");
        else Q = B || {}, B = null;
    return {
        opts: Q,
        cb: B
    }
}

