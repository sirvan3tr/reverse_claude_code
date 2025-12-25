async function lK7() {
    let [A, Q] = await Promise.all([gN(), sLA()]);
    n("tengu_startup_telemetry", {
        is_git: A,
        worktree_count: Q,
        sandbox_enabled: _B.isSandboxingEnabled(),
        are_unsandboxed_commands_allowed: _B.areUnsandboxedCommandsAllowed(),
        is_auto_bash_allowed_if_sandbox_enabled: _B.isAutoAllowBashIfSandboxedEnabled(),
        auto_updater_disabled: xL()
    })
}

