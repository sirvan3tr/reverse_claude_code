function Li5(A) {
    try {
        let Q = $D.inputSchema.safeParse(A);
        if (!Q.success) return `input:${A.toString()}`;
        let {
            url: B
        } = Q.data;
        return `domain:${new URL(B).hostname}`
    } catch {
        return `input:${A.toString()}`
    }
}

