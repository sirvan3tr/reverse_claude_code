function xg(A) {
    if (A.startsWith("!")) return "bash";
    if (A.startsWith("&")) return "background";
    return "prompt"
}

