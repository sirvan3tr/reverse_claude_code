function xn1(A, Q) {
    let B = null,
        G = A.content.map((Z) => {
            if (Z.type === "text") {
                let Y = E63(Q, Z.text);
                if (B === null) B = Y;
                return {
                    ...Z,
                    parsed: Y
                }
            }
            return Z
        });
    return {
        ...A,
        content: G,
        parsed_output: B
    }
}

