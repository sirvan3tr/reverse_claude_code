function ls2(A, Q) {
    let B = Object.keys(Q).map(Number),
        G = B.length > 0 ? Math.max(...B) + 1 : 1,
        {
            truncatedText: Z,
            placeholderContent: Y
        } = k17(A, G);
    if (!Y) return {
        newInput: A,
        newPastedContents: Q
    };
    return {
        newInput: Z,
        newPastedContents: {
            ...Q,
            [G]: {
                id: G,
                type: "text",
                content: Y
            }
        }
    }
}
