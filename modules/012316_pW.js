function pW(A, ...Q) {
    if ($V9) {
        let B = new Date().toISOString(),
            G = Q.length > 0 ? " " + JSON.stringify(Q) : "",
            Z = `[${B}] [Claude Chrome Native Host] ${A}${G}
`;
        try {
            uI7($V9, Z)
        } catch {}
    }
    console.error(`[Claude Chrome Native Host] ${A}`, ...Q)
}

