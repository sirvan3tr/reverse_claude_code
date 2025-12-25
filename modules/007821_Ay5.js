function Ay5(A) {
    if (A === void 0) return [];
    let Q = mD(),
        B = A - Q;
    return [{
        type: "budget_usd",
        used: Q,
        total: A,
        remaining: B
    }]
}

