async function Wi(A = {}) {
    let Q = A.model ? String(A.model) : p3(),
        B = qC(Q),
        G = await iD8(),
        Z = nD8();
    return {
        model: Q,
        sessionId: h0(),
        userType: "external",
        ...B.length > 0 ? {
            betas: B.join(",")
        } : {},
        envContext: G,
        ...process.env.CLAUDE_CODE_ENTRYPOINT && {
            entrypoint: process.env.CLAUDE_CODE_ENTRYPOINT
        },
        ...process.env.CLAUDE_AGENT_SDK_VERSION && {
            agentSdkVersion: process.env.CLAUDE_AGENT_SDK_VERSION
        },
        isInteractive: String(mhA()),
        clientType: dhA(),
        ...Z && {
            processMetrics: Z
        },
        sweBenchRunId: process.env.SWE_BENCH_RUN_ID || "",
        sweBenchInstanceId: process.env.SWE_BENCH_INSTANCE_ID || "",
        sweBenchTaskId: process.env.SWE_BENCH_TASK_ID || "",
        ...cD8()
    }
}

