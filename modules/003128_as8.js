function as8(A) {
    if (A.length === 0) return {};
    let Q = A[0].styles,
        B = A.slice(1),
        G = Q.color !== void 0 && B.every((V) => V.styles.color === Q.color) ? Q.color : void 0,
        Z = Q.backgroundColor !== void 0 && B.every((V) => V.styles.backgroundColor === Q.backgroundColor) ? Q.backgroundColor : void 0,
        Y = Q.dim !== void 0 && B.every((V) => V.styles.dim === Q.dim) ? Q.dim : void 0,
        J = Q.bold !== void 0 && B.every((V) => V.styles.bold === Q.bold) ? Q.bold : void 0,
        X = Q.italic !== void 0 && B.every((V) => V.styles.italic === Q.italic) ? Q.italic : void 0,
        I = Q.underline !== void 0 && B.every((V) => V.styles.underline === Q.underline) ? Q.underline : void 0,
        W = Q.strikethrough !== void 0 && B.every((V) => V.styles.strikethrough === Q.strikethrough) ? Q.strikethrough : void 0,
        K = Q.inverse !== void 0 && B.every((V) => V.styles.inverse === Q.inverse) ? Q.inverse : void 0;
    return {
        ...G !== void 0 && {
            color: G
        },
        ...Z !== void 0 && {
            backgroundColor: Z
        },
        ...Y !== void 0 && {
            dim: Y
        },
        ...J !== void 0 && {
            bold: J
        },
        ...X !== void 0 && {
            italic: X
        },
        ...I !== void 0 && {
            underline: I
        },
        ...W !== void 0 && {
            strikethrough: W
        },
        ...K !== void 0 && {
            inverse: K
        }
    }
}

