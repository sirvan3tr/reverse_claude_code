function fNA(A, Q) {
    let B = A;
    if (Q.inverse) B = V1.inverse(B);
    if (Q.strikethrough) B = V1.strikethrough(B);
    if (Q.underline) B = V1.underline(B);
    if (Q.italic) B = V1.italic(B);
    if (Q.bold) B = V1.bold(B);
    if (Q.dim) B = V1.dim(B);
    if (Q.color) B = bNA(B, Q.color, "foreground");
    if (Q.backgroundColor) B = bNA(B, Q.backgroundColor, "background");
    return B
}

