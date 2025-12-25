async function A79(A, Q, B, G, Z = !1, Y, J, X) {
    try {
        n("tengu_setup_github_actions_started", {
            skip_workflow: Z,
            has_api_key: !!Q,
            using_default_secret_name: B === "ANTHROPIC_API_KEY",
            selected_claude_workflow: Y.includes("claude"),
            selected_claude_review_workflow: Y.includes("claude-review"),
            ...X
        });
        let I = await WQ("gh", ["api", `repos/${A}`, "--jq", ".id"]);
        if (I.code !== 0) throw n("tengu_setup_github_actions_failed", {
            reason: "repo_not_found",
            exit_code: I.code,
            ...X
        }), Error(`Failed to access repository ${A}`);
        let W = await WQ("gh", ["api", `repos/${A}`, "--jq", ".default_branch"]);
        if (W.code !== 0) throw n("tengu_setup_github_actions_failed", {
            reason: "failed_to_get_default_branch",
            exit_code: W.code,
            ...X
        }), Error(`Failed to get default branch: ${W.stderr}`);
        let K = W.stdout.trim(),
            V = await WQ("gh", ["api", `repos/${A}/git/ref/heads/${K}`, "--jq", ".object.sha"]);
        if (V.code !== 0) throw n("tengu_setup_github_actions_failed", {
            reason: "failed_to_get_branch_sha",
            exit_code: V.code,
            ...X
        }), Error(`Failed to get branch SHA: ${V.stderr}`);
        let H = V.stdout.trim(),
            D = null;
        if (!Z) {
            G(), D = `add-claude-github-actions-${Date.now()}`;
            let F = await WQ("gh", ["api", "--method", "POST", `repos/${A}/git/refs`, "-f", `ref=refs/heads/${D}`, "-f", `sha=${H}`]);
            if (F.code !== 0) throw n("tengu_setup_github_actions_failed", {
                reason: "failed_to_create_branch",
                exit_code: F.code,
                ...X
            }), Error(`Failed to create branch: ${F.stderr}`);
            G();
            let E = [];
            if (Y.includes("claude")) E.push({
                path: ".github/workflows/claude.yml",
                content: x59,
                message: "Claude PR Assistant workflow"
            });
            if (Y.includes("claude-review")) {
                let z = gZ("tengu_gha_plugin_code_review");
                E.push({
                    path: ".github/workflows/claude-code-review.yml",
                    content: z ? k59 : v59,
                    message: "Claude Code Review workflow"
                })
            }
            for (let z of E) await r47(A, D, z.path, z.content, B, z.message, X)
        }
        if (G(), Q) {
            let F = await WQ("gh", ["secret", "set", B, "--body", Q, "--repo", A]);
            if (F.code !== 0) {
                n("tengu_setup_github_actions_failed", {
                    reason: "failed_to_set_api_key_secret",
                    exit_code: F.code,
                    ...X
                });
                let E = `

Need help? Common issues:
` + `• Permission denied → Run: gh auth refresh -h github.com -s repo
` + `• Not authorized → Ensure you have admin access to the repository
` + "• For manual setup → Visit: https://github.com/anthropics/claude-code-action";
                throw Error(`Failed to set API key secret: ${F.stderr||"Unknown error"}${E}`)
            }
        }
        if (!Z && D) {
            G();
            let F = `https://github.com/${A}/compare/${K}...${D}?quick_pull=1&title=${encodeURIComponent(S59)}&body=${encodeURIComponent(y59)}`;
            await F5(F)
        }
        n("tengu_setup_github_actions_completed", {
            skip_workflow: Z,
            has_api_key: !!Q,
            auth_type: J,
            using_default_secret_name: B === "ANTHROPIC_API_KEY",
            selected_claude_workflow: Y.includes("claude"),
            selected_claude_review_workflow: Y.includes("claude-review"),
            ...X
        }), d0((F) => ({
            ...F,
            githubActionSetupCount: (F.githubActionSetupCount ?? 0) + 1
        }))
    } catch (I) {
        if (!I || !(I instanceof Error) || !I.message.includes("Failed to")) n("tengu_setup_github_actions_failed", {
            reason: "unexpected_error",
            ...X
        });
        if (I instanceof Error) t(I);
        throw I
    }
}
