function OrA() {
    let A = mD8(),
        Q = null,
        B = qrA(),
        G = bhA();
    if (B !== void 0 && B !== null) Q = B;
    else if (G !== null) Q = G;
    if (Q === null || A.some((Z) => Z.value === Q)) return A;
    if (Q === "opusplan") return [...A, uD8()];
    if (!zB() && xg1(Q))
        if (Q === "sonnet") A.push(Sg1);
        else if (Q === "sonnet[1m]") A.push(AiQ);
    else if (Q === "opus") A.push(QiQ());
    else if (Q === "haiku") A.push(hD8());
    else A.push({
        value: Q,
        label: Q,
        description: "Custom model"
    });
    else A.push({
        value: Q,
        label: Q,
        description: "Custom model"
    });
    return A
}

