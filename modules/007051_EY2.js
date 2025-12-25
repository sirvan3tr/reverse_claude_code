function EY2(A) {
    for (let Q = A.length - 1; Q >= 0; Q--) {
        let B = A[Q],
            G = B ? jo(B) : void 0;
        if (G) return {
            input_tokens: G.input_tokens,
            output_tokens: G.output_tokens,
            cache_creation_input_tokens: G.cache_creation_input_tokens ?? 0,
            cache_read_input_tokens: G.cache_read_input_tokens ?? 0
        }
    }
    return null
}

