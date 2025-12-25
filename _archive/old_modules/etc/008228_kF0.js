function* kF0(A, Q) {
    for (let B of A) {
        let G = B.message.content.filter((Z) => Z.type === "tool_use");
        for (let Z of G) yield f0({
            content: [{
                type: "tool_result",
                content: Q,
                is_error: !0,
                tool_use_id: Z.id
            }],
            toolUseResult: Q
        })
    }
}
