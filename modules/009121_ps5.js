function ps5(A, Q, B, G) {
    let Z = D1A({
            permissionMode: A,
            mainLoopModel: p3(),
            exceeds200kTokens: Q
        }),
        Y = B?.outputStyle || qD;
    return {
        ...aF(),
        model: {
            id: Z,
            display_name: wC(Z)
        },
        workspace: {
            current_dir: t1(),
            project_dir: nQ()
        },
        version: {
            ISSUES_EXPLAINER: "report the issue at https://github.com/anthropics/claude-code/issues",
            PACKAGE_URL: "@anthropic-ai/claude-code",
            README_URL: "https://code.claude.com/docs/en/overview",
            VERSION: "2.0.76",
            FEEDBACK_CHANNEL: "https://github.com/anthropics/claude-code/issues",
            BUILD_TIME: "2025-12-22T23:56:12Z"
        }.VERSION,
        output_style: {
            name: Y
        },
        cost: {
            total_cost_usd: mD(),
            total_duration_ms: MEA(),
            total_api_duration_ms: LO(),
            total_lines_added: R8A(),
            total_lines_removed: _8A()
        },
        context_window: {
            total_input_tokens: yhA(),
            total_output_tokens: vhA(),
            context_window_size: NO(Z),
            current_usage: EY2(G)
        },
        exceeds_200k_tokens: Q
    }
}

