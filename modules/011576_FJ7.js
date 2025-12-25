function FJ7(A, Q) {
    for (let B = 0; B < A.length; B++)
        if (A[B] === Q) {
            let G = 0,
                Z = B - 1;
            while (Z >= 0 && A[Z] === "\\") G++, Z--;
            if (G % 2 === 0) return B
        } return -1
}

