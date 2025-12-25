function Um5(A) {
    if (!A || A.type !== "command") return [];
    let Q = [];
    for (let B of A.children) {
        if (!B) continue;
        if (B.type === "variable_assignment") Q.push(B.text);
        else if (B.type === "command_name" || B.type === "word") break
    }
    return Q
}

