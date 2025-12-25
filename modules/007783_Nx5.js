async function Nx5(A, Q, B, G, Z, Y) {
    if (F0(process.env.CLAUDE_CODE_DISABLE_ATTACHMENTS)) return [];
    let J = r9();
    setTimeout(() => {
        J.abort()
    }, 1000);
    let X = {
            ...Q,
            abortController: J
        },
        I = !Q.agentId,
        W = A ? [vX("at_mentioned_files", () => kx5(A, X)), vX("mcp_resources", () => fx5(A, X)), vX("agent_mentions", () => Promise.resolve(bx5(A, Q.options.agentDefinitions.activeAgents)))] : [],
        K = await Promise.all(W),
        V = [vX("changed_files", () => hx5(X)), vX("nested_memory", () => gx5(X)), vX("ultra_claude_md", async () => Sx5(Z)), vX("plan_mode", () => Mx5(Z, Q)), vX("plan_mode_exit", () => Rx5(Q)), vX("delegate_mode", () => _x5(Q)), vX("delegate_mode_exit", () => Promise.resolve(jx5())), vX("todo_reminders", () => ox5(Z, Q)), ...[], vX("critical_system_reminder", () => Promise.resolve(Tx5(Q)))],
        H = I ? [vX("ide_selection", async () => xx5(B, Q)), vX("ide_opened_file", async () => vx5(B, Q)), vX("output_style", async () => Promise.resolve(Px5())), vX("queued_commands", async () => Lx5(G)), vX("diagnostics", async () => ix5()), vX("lsp_diagnostics", async () => nx5()), vX("unified_tasks", async () => sx5(Q, Z)), vX("async_hook_responses", async () => tx5()), vX("memory", async () => _j2(Q, Z, Y)), vX("token_usage", async () => Promise.resolve(ex5(Z ?? []))), vX("budget_usd", async () => Promise.resolve(Ay5(Q.options.maxBudgetUsd)))] : [],
        [D, F] = await Promise.all([Promise.all(V), Promise.all(H)]);
    return [...K.flat(), ...D.flat(), ...F.flat()]
}
