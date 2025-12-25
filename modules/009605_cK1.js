async function cK1(A, Q, B) {
    await VD("tool_decision", {
        decision: Q,
        source: B,
        tool_name: A
    })
}

