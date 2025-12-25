function do5(A = [], Q = P6.minMatchCharLength) {
    let B = [],
        G = -1,
        Z = -1,
        Y = 0;
    for (let J = A.length; Y < J; Y += 1) {
        let X = A[Y];
        if (X && G === -1) G = Y;
        else if (!X && G !== -1) {
            if (Z = Y - 1, Z - G + 1 >= Q) B.push([G, Z]);
            G = -1
        }
    }
    if (A[Y - 1] && Y - G >= Q) B.push([G, Y - 1]);
    return B
}

