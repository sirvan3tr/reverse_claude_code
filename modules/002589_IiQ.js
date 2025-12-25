function IiQ(A, Q, B = {}) {
    let {
        envContext: G,
        processMetrics: Z,
        ...Y
    } = A, J = {
        platform: G.platform,
        arch: G.arch,
        node_version: G.nodeVersion,
        terminal: G.terminal || "unknown",
        package_managers: G.packageManagers,
        runtimes: G.runtimes,
        is_running_with_bun: G.isRunningWithBun,
        is_ci: G.isCi,
        is_claubbit: G.isClaubbit,
        is_claude_code_remote: G.isClaudeCodeRemote,
        is_conductor: G.isConductor,
        is_github_action: G.isGithubAction,
        is_claude_code_action: G.isClaudeCodeAction,
        is_claude_ai_auth: G.isClaudeAiAuth,
        version: G.version,
        build_time: G.buildTime,
        deployment_environment: G.deploymentEnvironment
    };
    if (G.remoteEnvironmentType) J.remote_environment_type = G.remoteEnvironmentType;
    if (G.claudeCodeContainerId) J.claude_code_container_id = G.claudeCodeContainerId;
    if (G.claudeCodeRemoteSessionId) J.claude_code_remote_session_id = G.claudeCodeRemoteSessionId;
    if (G.tags) J.tags = G.tags.split(",").map((I) => I.trim()).filter(Boolean);
    if (G.githubEventName) J.github_event_name = G.githubEventName;
    if (G.githubActionsRunnerEnvironment) J.github_actions_runner_environment = G.githubActionsRunnerEnvironment;
    if (G.githubActionsRunnerOs) J.github_actions_runner_os = G.githubActionsRunnerOs;
    if (G.githubActionRef) J.github_action_ref = G.githubActionRef;
    if (G.wslVersion) J.wsl_version = G.wslVersion;
    if (G.versionBase) J.version_base = G.versionBase;
    let X = {
        session_id: Y.sessionId,
        model: Y.model,
        user_type: Y.userType,
        is_interactive: Y.isInteractive === "true",
        client_type: Y.clientType
    };
    if (Y.betas) X.betas = Y.betas;
    if (Y.entrypoint) X.entrypoint = Y.entrypoint;
    if (Y.agentSdkVersion) X.agent_sdk_version = Y.agentSdkVersion;
    if (Y.sweBenchRunId) X.swe_bench_run_id = Y.sweBenchRunId;
    if (Y.sweBenchInstanceId) X.swe_bench_instance_id = Y.sweBenchInstanceId;
    if (Y.sweBenchTaskId) X.swe_bench_task_id = Y.sweBenchTaskId;
    if (Y.agentId) X.agent_id = Y.agentId;
    if (Y.parentSessionId) X.parent_session_id = Y.parentSessionId;
    if (Y.agentType) X.agent_type = Y.agentType;
    if (Q.githubActionsMetadata) {
        let I = Q.githubActionsMetadata;
        J.github_actions_metadata = {
            actor_id: I.actorId,
            repository_id: I.repositoryId,
            repository_owner_id: I.repositoryOwnerId
        }
    }
    return {
        env: J,
        ...Z && {
            process: JSON.stringify(Z)
        },
        core: X,
        additional: B
    }
}
