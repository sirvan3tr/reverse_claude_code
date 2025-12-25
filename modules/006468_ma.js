function ma() {
    try {
        let A = e50();
        if (A) {
            if (A.version === 2) return bTA.parse(A.data);
            let Q = kTA.parse(A.data);
            return A70(Q)
        }
        return {
            version: 2,
            plugins: {}
        }
    } catch (A) {
        let Q = A instanceof Error ? A.message : String(A);
        return k(`Failed to load installed plugins from disk: ${Q}`, {
            level: "error"
        }), {
            version: 2,
            plugins: {}
        }
    }
}

