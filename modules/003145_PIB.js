function PIB(A) {
    let Q = [],
        B = [];
    for (let G of A)
        if (G.type === "ansi") Q = gtA(Q, [G]);
        else if (G.type === "char") B.push({
        ...G,
        styles: [...Q]
    });
    return B
}

