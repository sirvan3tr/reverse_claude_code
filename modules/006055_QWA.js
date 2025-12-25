function QWA(A) {
    if (!A) return {};
    if (A instanceof Headers) return Object.fromEntries(A.entries());
    if (Array.isArray(A)) return Object.fromEntries(A);
    return {
        ...A
    }
}

