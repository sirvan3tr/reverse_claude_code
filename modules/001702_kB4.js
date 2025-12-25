function kB4(A, Q) {
    for (let B = 0; B < Q.length; B++) {
        let G = Q.charAt(B);
        if (G === "\r") {
            if (B + 1 < Q.length && Q.charAt(B + 1) === `
`) return `\r
`;
            return "\r"
        } else if (G === `
`) return `
`
    }
    return A && A.eol || `
`
}

