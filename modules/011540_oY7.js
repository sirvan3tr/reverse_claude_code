function oY7(A, Q) {
    let B = Math.min(A.max_tokens, Q),
        G = {
            ...A
        };
    if (G.thinking?.budget_tokens) G.thinking = {
        ...G.thinking,
        budget_tokens: Math.min(G.thinking.budget_tokens, B - 1)
    };
    return {
        ...G,
        max_tokens: B
    }
}

