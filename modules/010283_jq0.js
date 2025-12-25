function jq0(A, Q) {
    A.tokenCount += GSA(Q.message.usage);
    for (let B of Q.message.content)
        if (B.type === "tool_use") A.toolUseCount++, A.recentActivities.push({
            toolName: B.name,
            input: B.input
        });
    while (A.recentActivities.length > kB7) A.recentActivities.shift()
}

