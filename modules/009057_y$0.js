function y$0(A, Q, B, G, Z, Y) {
    let I = Q.slice(0, B).lastIndexOf(" ") + 1,
        W;
    if (Y === "variable") W = "$" + A.displayText + " ";
    else if (Y === "command") W = A.displayText + " ";
    else W = A.displayText;
    let K = Q.slice(0, I) + W + Q.slice(B);
    G(K), Z(I + W.length)
}
