function hvB(A) {
    if (A.startsWith("#/")) return A.substring(2);
    else if (A.startsWith("#") || A.startsWith("?")) return A.substring(1);
    return A
}

