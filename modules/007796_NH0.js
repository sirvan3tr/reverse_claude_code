function NH0(A, Q) {
    let B = [];
    for (let G of A)
        if (!Q.readFileState.has(G.path)) B.push({
            type: "nested_memory",
            path: G.path,
            content: G
        }), Q.readFileState.set(G.path, {
            content: G.content,
            timestamp: Date.now(),
            offset: void 0,
            limit: void 0
        });
    return B
}

