function MrA(A) {
    if (!A) return "Sonnet (default)";
    if (A === "inherit") return "Inherit from parent";
    return A.charAt(0).toUpperCase() + A.slice(1)
}

