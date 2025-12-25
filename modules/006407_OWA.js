function OWA(A, Q) {
    if (A.length === 0) return null;
    if (Q > 0) return {
        type: "warning",
        message: A.length === 1 ? `Warning: Failed to load marketplace '${A[0].name}': ${A[0].error}` : `Warning: Failed to load ${A.length} marketplaces: ${qA5(A)}`
    };
    return {
        type: "error",
        message: `Failed to load all marketplaces. Errors: ${NA5(A)}`
    }
}

