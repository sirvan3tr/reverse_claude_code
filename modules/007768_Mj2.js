function Mj2(A) {
    let Q = [],
        B = [],
        G = {},
        Z = A.tasks ?? {};
    for (let Y of Object.values(Z)) {
        if (Y.notified && Y.status !== "running") continue;
        let J = null;
        if (Y.status === "running") {
            let X = s00(Y.id, Y.outputOffset);
            if (X.content) J = X.content, G[Y.id] = {
                ...Y,
                outputOffset: X.newOffset
            };
            let W = Nj2(Y.type)?.getProgressMessage(Y) ?? null;
            if (W) B.push({
                type: "task_progress",
                taskId: Y.id,
                taskType: Y.type,
                message: W
            })
        }
        if (Y.status !== "running" && Y.status !== "pending" && !Y.notified) {
            let X = s00(Y.id, Y.outputOffset);
            if (X.content) J = X.content;
            Q.push({
                type: "task_status",
                taskId: Y.id,
                taskType: Y.type,
                status: Y.status,
                description: Y.description,
                deltaSummary: J
            }), G[Y.id] = {
                ...G[Y.id] ?? Y,
                notified: !0,
                outputOffset: X.newOffset
            }
        }
    }
    return {
        attachments: Q,
        progressAttachments: B,
        updatedTasks: G
    }
}
