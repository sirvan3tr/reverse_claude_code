async function sx5(A, Q) {
    let B = await A.getAppState(),
        {
            attachments: G,
            progressAttachments: Z,
            updatedTasks: Y
        } = Mj2(B),
        J = rx5(Q),
        X = Z.filter((K) => {
            return (J.get(K.taskId) ?? 1 / 0) >= qx5
        });
    for (let K of X) {
        let V = Y[K.taskId] ?? B.tasks?.[K.taskId];
        if (V) Y[K.taskId] = Oj2(V)
    }
    if (Object.keys(Y).length > 0) A.setAppState((K) => ({
        ...K,
        tasks: {
            ...K.tasks,
            ...Y
        }
    }));
    let I = G.map((K) => ({
            type: "task_status",
            taskId: K.taskId,
            taskType: K.taskType,
            status: K.status,
            description: K.description,
            deltaSummary: K.deltaSummary
        })),
        W = X.map((K) => ({
            type: "task_progress",
            taskId: K.taskId,
            taskType: K.taskType,
            message: K.message
        }));
    return [...I, ...W]
}
