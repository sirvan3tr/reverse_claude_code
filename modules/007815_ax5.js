function ax5(A) {
    let Q = -1,
        B = -1,
        G = 0,
        Z = 0;
    for (let Y = A.length - 1; Y >= 0; Y--) {
        let J = A[Y];
        if (J?.type === "assistant") {
            if (qJ1(J)) continue;
            if (Q === -1) G++;
            if (B === -1) Z++;
            if (Q === -1 && "message" in J && Array.isArray(J.message?.content) && J.message.content.some((X) => X.type === "tool_use" && X.name === "TodoWrite")) Q = Y
        } else if (B === -1 && J?.type === "attachment" && J.attachment.type === "todo_reminder") B = Y;
        if (Q !== -1 && B !== -1) break
    }
    return {
        turnsSinceLastTodoWrite: G,
        turnsSinceLastReminder: Z
    }
}
