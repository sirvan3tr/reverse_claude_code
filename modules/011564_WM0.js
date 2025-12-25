function WM0(A, Q, B, G, Z, Y = 1) {
    let J = A === "1",
        X = B && T_(B) && typeof B === "string" && !/^\d+$/.test(B);
    if (Z.length > 0) Z.pop();
    if (X) {
        if (G.push({
                target: B,
                operator: Q
            }), !J) Z.push(A + Q, B);
        return {
            skip: Y
        }
    }
    if (!J) {
        if (Z.push(A + Q), B) return Z.push(B), {
            skip: 1
        }
    }
    return {
        skip: 0
    }
}

