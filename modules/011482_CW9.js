function CW9(A, Q) {
    let B = [];
    if (Q > 0) {
        let Z = UY7.filter((Y) => Q >= Y.tokens);
        for (let Y of Z) {
            let J = Q / Y.tokens;
            if (J >= 2) B.push(`You've used ~${Math.floor(J)}x more tokens than ${Y.name}`);
            else B.push(`You've used the same number of tokens as ${Y.name}`)
        }
    }
    if (A.longestSession) {
        let Z = A.longestSession.duration / 60000;
        for (let Y of wY7) {
            let J = Z / Y.minutes;
            if (J >= 2) B.push(`Your longest session is ~${Math.floor(J)}x longer than ${Y.name}`)
        }
    }
    if (B.length === 0) return "";
    let G = Math.floor(Math.random() * B.length);
    return B[G]
}

