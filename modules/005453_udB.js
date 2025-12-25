function udB(A, Q, B, G) {
    if (A.issues.length)
        if (G[B] === void 0)
            if (B in G) Q.value[B] = void 0;
            else Q.value[B] = A.value;
    else Q.issues.push(...zw(B, A.issues));
    else if (A.value === void 0) {
        if (B in G) Q.value[B] = void 0
    } else Q.value[B] = A.value
}

