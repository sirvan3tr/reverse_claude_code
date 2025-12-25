function kDA(A) {
    return (Q, B) => {
        let G = B?.context ? String(B.context) : "standalone",
            Z;
        if (G === "formatting" && A.formattingValues) {
            let J = A.defaultFormattingWidth || A.defaultWidth,
                X = B?.width ? String(B.width) : J;
            Z = A.formattingValues[X] || A.formattingValues[J]
        } else {
            let J = A.defaultWidth,
                X = B?.width ? String(B.width) : A.defaultWidth;
            Z = A.values[X] || A.values[J]
        }
        let Y = A.argumentCallback ? A.argumentCallback(Q) : Q;
        return Z[Y]
    }
}
