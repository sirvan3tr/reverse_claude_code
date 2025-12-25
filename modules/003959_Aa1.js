function Aa1(A) {
    if (!A) return "";
    let Q = Array.isArray(A) ? A.join("") : A,
        {
            truncatedContent: B
        } = ig(Q);
    return B
}

