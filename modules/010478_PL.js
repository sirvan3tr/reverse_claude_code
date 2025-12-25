function PL({
    inputString: A,
    precedingInputBlocks: Q
}) {
    if (Q.length === 0) return A;
    return [...Q, {
        text: A,
        type: "text"
    }]
}

