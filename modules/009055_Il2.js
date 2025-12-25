function Il2(A) {
    if (A.isQuoted) return A.token.slice(2).replace(/"$/, "");
    else if (A.token.startsWith("@")) return A.token.substring(1);
    else return A.token
}

