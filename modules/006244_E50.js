function E50(A) {
    let Q = z50(A);
    if (Q) {
        let B = Q.replace(/\n/g, " ").trim();
        if (B.length > 200) B = B.slice(0, 200).trim() + "…";
        return B
    }
    return "No prompt"
}

