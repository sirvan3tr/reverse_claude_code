function OB7(A) {
    let Q = A.filter((Z) => {
            let Y = Z.data.message;
            return Y.type === "user" && Y.message.content.some((J) => J.type === "tool_result")
        }).length,
        B = [...A].reverse().find((Z) => Z.data.message.type === "assistant"),
        G = null;
    if (B?.data.message.type === "assistant") {
        let Z = B.data.message.message.usage;
        G = (Z.cache_creation_input_tokens ?? 0) + (Z.cache_read_input_tokens ?? 0) + Z.input_tokens + Z.output_tokens
    }
    return {
        toolUseCount: Q,
        tokens: G
    }
}

