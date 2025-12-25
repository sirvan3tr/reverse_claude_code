function O85(A) {
    if (A.message.content[0]?.type !== "tool_use") return;
    return A.message.content[0].id
}
