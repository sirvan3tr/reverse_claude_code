function E63(A, Q) {
    if (A.output_format?.type !== "json_schema") return null;
    try {
        if ("parse" in A.output_format) return A.output_format.parse(Q);
        return JSON.parse(Q)
    } catch (B) {
        throw new U2(`Failed to parse structured output: ${B}`)
    }
}
