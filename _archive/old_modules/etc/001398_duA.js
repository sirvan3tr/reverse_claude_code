function duA(A) {
    if (A.urlPatterns && A.variations.some((Q) => Se0(Q) && ("urlRedirect" in Q))) return "redirect";
    else if (A.variations.some((Q) => Se0(Q) && (Q.domMutations || ("js" in Q) || ("css" in Q)))) return "visual";
    return "unknown"
}
