function JM0(A) {
    if (!A) return;
    try {
        if (!A.ended && !A.aborted) A.abort()
    } catch {}
}

