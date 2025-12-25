function p02(A, Q) {
    let B = 0;
    for (let G = 0; G < A.length; G++)
        if (A[G] === Q) {
            let Z = 0,
                Y = G - 1;
            while (Y >= 0 && A[Y] === "\\") Z++, Y--;
            if (Z % 2 === 0) B++
        } return B
}

