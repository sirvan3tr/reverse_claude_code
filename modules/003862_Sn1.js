function Sn1(A, Q) {
    if (!Q || !("parse" in (Q.output_format ?? {}))) return {
        ...A,
        content: A.content.map((B) => {
            if (B.type === "text") return {
                ...B,
                parsed: null
            };
            return B
        }),
        parsed_output: null
    };
    return xn1(A, Q)
}

