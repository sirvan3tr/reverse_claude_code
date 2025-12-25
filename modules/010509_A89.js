function A89(A) {
    let Q = [],
        B = [];
    for (let G of A)
        if (G.type === "tool_result") Q.push(G);
        else B.push(G);
    return [...Q, ...B]
}

