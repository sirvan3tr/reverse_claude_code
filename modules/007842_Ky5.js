async function Ky5(A) {
    let Q = await A.getAppState();
    return Object.values(Q.tasks).filter((G) => G.type === "local_agent").flatMap((G) => {
        if (G.retrieved) return [];
        let {
            status: Z
        } = G;
        if (Z === "completed" || Z === "failed" || Z === "killed") return [Q4({
            type: "task_status",
            taskId: G.agentId,
            taskType: "local_agent",
            description: G.description,
            status: Z,
            deltaSummary: G.error ?? null
        })];
        return []
    })
}

