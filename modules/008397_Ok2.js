function Ok2(A) {
    if (A === "~" || A.startsWith("~/")) return DE0() + A.slice(1);
    return A
}

