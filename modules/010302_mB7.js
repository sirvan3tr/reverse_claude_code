function mB7(A) {
    let Q = 0,
        B = 0;
    for (let G of A)
        if (typeof G !== "string") Q++, B += G.content.length;
    return {
        searchCount: Q,
        totalResultCount: B
    }
}

