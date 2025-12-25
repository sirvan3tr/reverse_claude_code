function Vx5(A) {
    let Q = A.findLast((Z) => Z.type === "assistant" && Z.message.content.some((Y) => Y.type === "tool_use" && Y.name === MX.name));
    if (!Q) return [];
    let B = Q.message.content.find((Z) => Z.type === "tool_use" && Z.name === MX.name)?.input;
    if (!B) return [];
    let G = MX.inputSchema.safeParse(B);
    if (!G.success) return [];
    return G.data.todos
}
