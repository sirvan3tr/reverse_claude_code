function o90(A, Q, B, G = {}) {
    let Z = LB(G),
        Y = {
            ...LB(G),
            check: "string_format",
            type: "string",
            format: Q,
            fn: typeof B === "function" ? B : (X) => B.test(X),
            ...Z
        };
    if (B instanceof RegExp) Y.pattern = B;
    return new A(Y)
}
