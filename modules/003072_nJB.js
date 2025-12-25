function nJB(A, Q) {
    let B = "";
    if (A < 0) B += ro8(-A);
    else if (A > 0) B += oo8(A);
    if (Q < 0) B += iJB(-Q);
    else if (Q > 0) B += ao8(Q);
    return B
}

