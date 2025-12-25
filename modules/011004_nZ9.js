function nZ9(A) {
    if (A.length === 0) return "";
    let B = (A.length <= lL0 ? A : [...A.slice(0, lL0 / 2), ...A.slice(-lL0 / 2)]).map(M77).filter(Boolean).join(" ").replace(/\s+/g, " ").trim();
    return B.length > lZ9 ? B.slice(0, lZ9) + "…" : B
}

