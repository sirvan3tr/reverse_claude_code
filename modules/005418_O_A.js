function O_A(A) {
    if (A instanceof Set) return "set";
    if (A instanceof Map) return "map";
    if (A instanceof File) return "file";
    return "unknown"
}

