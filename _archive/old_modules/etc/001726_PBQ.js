function PBQ(A, Q) {
    let B = Q.slice(0).sort((Z, Y) => {
            let J = Z.offset - Y.offset;
            if (J === 0) return Z.length - Y.length;
            return J
        }),
        G = A.length;
    for (let Z = B.length - 1; Z >= 0; Z--) {
        let Y = B[Z];
        if (Y.offset + Y.length <= G) A = fmA(A, Y);
        else throw Error("Overlapping edit");
        G = Y.offset
    }
    return A
}
