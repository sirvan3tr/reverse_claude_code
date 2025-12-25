function yo8(A) {
    let Q = A.codePointAt(0);
    if (Q >= 127462 && Q <= 127487) {
        let B = 0;
        for (let G of A) B++;
        return B === 1 ? 1 : 2
    }
    if (A.length === 2) {
        if (A.codePointAt(1) === 65039 && (Q >= 48 && Q <= 57 || Q === 35 || Q === 42)) return 1
    }
    return 2
}

