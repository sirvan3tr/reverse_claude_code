function ic2(A) {
    if (A.startsWith("$")) return "variable";
    if (A.includes("/") || A.startsWith("~") || A.startsWith(".")) return "file";
    return "command"
}

