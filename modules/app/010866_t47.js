function t47(A) {
    let [Q] = $J.useState(() => eq()), [B, G] = $J.useState({
        ...s47,
        useExistingKey: !!Q,
        selectedApiKeyOption: Q ? "existing" : pU() ? "oauth" : "new"
    });
    xQ(), $J.default.useEffect(() => {
        n("tengu_install_github_app_started", {})
    }, []);
    let Z = $J.useCallback(async () => {
        let j = [];
        try {
            CH1("gh --version", {
                stdio: "ignore"
            })
        } catch {
            j.push({
                title: "GitHub CLI not found",
                message: "GitHub CLI (gh) does not appear to be installed or accessible.",
                instructions: ["Install GitHub CLI from https://cli.github.com/", "macOS: brew install gh", "Windows: winget install --id GitHub.cli", "Linux: See installation instructions at https://github.com/cli/cli#installation"]
            })
        }
        try {
            let S = CH1("gh auth status -a", {
                encoding: "utf8"
            }).match(/Token scopes:.*$/m);
            if (S) {
                let u = S[0],
                    g = [];
                if (!u.includes("repo")) g.push("repo");
                if (!u.includes("workflow")) g.push("workflow");
                if (g.length > 0) {
                    G((s) => ({
                        ...s,
                        step: "error",
                        error: `GitHub CLI is missing required permissions: ${g.join(", ")}.`,
                        errorReason: "Missing required scopes",
                        errorInstructions: [`Your GitHub CLI authentication is missing the "${g.join('" and "')}" scope${g.length>1?"s":""} needed to manage GitHub Actions and secrets.`, "", "To fix this, run:", "  gh auth refresh -h github.com -s repo,workflow", "", "This will add the necessary permissions to manage workflows and secrets."]
                    }));
                    return
                }
            }
        } catch {
            j.push({
                title: "GitHub CLI not authenticated",
                message: "GitHub CLI does not appear to be authenticated.",
                instructions: ["Run: gh auth login", "Follow the prompts to authenticate with GitHub", "Or set up authentication using environment variables or other methods"]
            })
        }
        let P = "";
        try {
            CH1("git rev-parse --is-inside-work-tree", {
                stdio: "ignore"
            });
            let S = CH1("git remote get-url origin", {
                encoding: "utf8"
            }).trim().match(/github\.com[:/]([^/]+\/[^/]+)(\.git)?$/);
            if (S) P = S[1]?.replace(/\.git$/, "") || ""
        } catch {}
        n("tengu_install_github_app_step_completed", {
            step: "check-gh"
        }), G((b) => ({
            ...b,
            warnings: j,
            currentRepo: P,
            selectedRepoName: P,
            useCurrentRepo: !!P,
            step: j.length > 0 ? "warnings" : "choose-repo"
        }))
    }, []);
    $J.default.useEffect(() => {
        if (B.step === "check-gh") Z()
    }, [B.step, Z]);
    let Y = $J.useCallback(async (j, P) => {
        G((b) => ({
            ...b,
            step: "creating",
            currentWorkflowInstallStep: 0
        }));
        try {
            await A79(B.selectedRepoName, j, P, () => {
                G((b) => ({
                    ...b,
                    currentWorkflowInstallStep: b.currentWorkflowInstallStep + 1
                }))
            }, B.workflowAction === "skip", B.selectedWorkflows, B.authType, {
                useCurrentRepo: B.useCurrentRepo,
                workflowExists: B.workflowExists,
                secretExists: B.secretExists
            }), n("tengu_install_github_app_step_completed", {
                step: "creating"
            }), G((b) => ({
                ...b,
                step: "success"
            }))
        } catch (b) {
            let S = b instanceof Error ? b.message : "Failed to set up GitHub Actions";
            if (S.includes("workflow file already exists")) n("tengu_install_github_app_error", {
                reason: "workflow_file_exists"
            }), G((u) => ({
                ...u,
                step: "error",
                error: "A Claude workflow file already exists in this repository.",
                errorReason: "Workflow file conflict",
                errorInstructions: ["The file .github/workflows/claude.yml already exists", "You can either:", "  1. Delete the existing file and run this command again", "  2. Update the existing file manually using the template from:", `     ${nb}`]
            }));
            else n("tengu_install_github_app_error", {
                reason: "setup_github_actions_failed"
            }), G((u) => ({
                ...u,
                step: "error",
                error: S,
                errorReason: "GitHub Actions setup failed",
                errorInstructions: []
            }))
        }
    }, [B.selectedRepoName, B.workflowAction, B.selectedWorkflows, B.useCurrentRepo, B.workflowExists, B.secretExists, B.authType]);
    async function J() {
        await F5("https://github.com/apps/claude")
    }
    async function X(j) {
        try {
            let P = await WQ("gh", ["api", `repos/${j}`, "--jq", ".permissions.admin"]);
            if (P.code === 0) return {
                hasAccess: P.stdout.trim() === "true"
            };
            if (P.stderr.includes("404") || P.stderr.includes("Not Found")) return {
                hasAccess: !1,
                error: "repository_not_found"
            };
            return {
                hasAccess: !1
            }
        } catch {
            return {
                hasAccess: !1
            }
        }
    }
    async function I(j) {
        return (await WQ("gh", ["api", `repos/${j}/contents/.github/workflows/claude.yml`, "--jq", ".sha"])).code === 0
    }
    async function W() {
        let j = await WQ("gh", ["secret", "list", "--app", "actions", "--repo", B.selectedRepoName]);
        if (j.code === 0)
            if (j.stdout.split(`
`).some((S) => {
                    return /^ANTHROPIC_API_KEY\s+/.test(S)
                })) G((S) => ({
                ...S,
                secretExists: !0,
                step: "check-existing-secret"
            }));
            else if (Q) G((S) => ({
            ...S,
            apiKeyOrOAuthToken: Q,
            useExistingKey: !0
        })), await Y(Q, B.secretName);
        else G((S) => ({
            ...S,
            step: "api-key"
        }));
        else if (Q) G((P) => ({
            ...P,
            apiKeyOrOAuthToken: Q,
            useExistingKey: !0
        })), await Y(Q, B.secretName);
        else G((P) => ({
            ...P,
            step: "api-key"
        }))
    }
    let K = async () => {
        if (B.step === "warnings") n("tengu_install_github_app_step_completed", {
            step: "warnings"
        }), G((j) => ({
            ...j,
            step: "install-app"
        })), setTimeout(() => {
            J()
        }, 0);
        else if (B.step === "choose-repo") {
            let j = B.useCurrentRepo ? B.currentRepo : B.selectedRepoName;
            if (!j.trim()) return;
            let P = [];
            if (j.includes("github.com")) {
                let u = j.match(/github\.com[:/]([^/]+\/[^/]+)(\.git)?$/);
                if (!u) P.push({
                    title: "Invalid GitHub URL format",
                    message: "The repository URL format appears to be invalid.",
                    instructions: ["Use format: owner/repo or https://github.com/owner/repo", "Example: anthropics/claude-cli"]
                });
                else j = u[1]?.replace(/\.git$/, "") || ""
            }
            if (!j.includes("/")) P.push({
                title: "Repository format warning",
                message: 'Repository should be in format "owner/repo"',
                instructions: ["Use format: owner/repo", "Example: anthropics/claude-cli"]
            });
            let b = await X(j);
            if (b.error === "repository_not_found") P.push({
                title: "Repository not found",
                message: `Repository ${j} was not found or you don't have access.`,
                instructions: [`Check that the repository name is correct: ${j}`, "Ensure you have access to this repository", 'For private repositories, make sure your GitHub token has the "repo" scope', "You can add the repo scope with: gh auth refresh -h github.com -s repo,workflow"]
            });
            else if (!b.hasAccess) P.push({
                title: "Admin permissions required",
                message: `You might need admin permissions on ${j} to set up GitHub Actions.`,
                instructions: ["Repository admins can install GitHub Apps and set secrets", "Ask a repository admin to run this command if setup fails", "Alternatively, you can use the manual setup instructions"]
            });
            let S = await I(j);
            if (P.length > 0) {
                let u = [...B.warnings, ...P];
                G((g) => ({
                    ...g,
                    selectedRepoName: j,
                    workflowExists: S,
                    warnings: u,
                    step: "warnings"
                }))
            } else n("tengu_install_github_app_step_completed", {
                step: "choose-repo"
            }), G((u) => ({
                ...u,
                selectedRepoName: j,
                workflowExists: S,
                step: "install-app"
            })), setTimeout(() => {
                J()
            }, 0)
        } else if (B.step === "install-app")
            if (n("tengu_install_github_app_step_completed", {
                    step: "install-app"
                }), B.workflowExists) G((j) => ({
                ...j,
                step: "check-existing-workflow"
            }));
            else G((j) => ({
                ...j,
                step: "select-workflows"
            }));
        else if (B.step === "check-existing-workflow") return;
        else if (B.step === "select-workflows") return;
        else if (B.step === "check-existing-secret")
            if (n("tengu_install_github_app_step_completed", {
                    step: "check-existing-secret"
                }), B.useExistingSecret) await Y(null, B.secretName);
            else await Y(B.apiKeyOrOAuthToken, B.secretName);
        else if (B.step === "api-key") {
            if (B.selectedApiKeyOption === "oauth") return;
            let j = B.selectedApiKeyOption === "existing" ? Q : B.apiKeyOrOAuthToken;
            if (!j) {
                n("tengu_install_github_app_error", {
                    reason: "api_key_missing"
                }), G((b) => ({
                    ...b,
                    step: "error",
                    error: "API key is required"
                }));
                return
            }
            G((b) => ({
                ...b,
                apiKeyOrOAuthToken: j,
                useExistingKey: B.selectedApiKeyOption === "existing"
            }));
            let P = await WQ("gh", ["secret", "list", "--app", "actions", "--repo", B.selectedRepoName]);
            if (P.code === 0)
                if (P.stdout.split(`
`).some((u) => {
                        return /^ANTHROPIC_API_KEY\s+/.test(u)
                    })) n("tengu_install_github_app_step_completed", {
                    step: "api-key"
                }), G((u) => ({
                    ...u,
                    secretExists: !0,
                    step: "check-existing-secret"
                }));
                else n("tengu_install_github_app_step_completed", {
                    step: "api-key"
                }), await Y(j, B.secretName);
            else n("tengu_install_github_app_step_completed", {
                step: "api-key"
            }), await Y(j, B.secretName)
        }
    }, V = (j) => {
        G((P) => ({
            ...P,
            selectedRepoName: j
        }))
    }, H = (j) => {
        G((P) => ({
            ...P,
            apiKeyOrOAuthToken: j
        }))
    }, D = (j) => {
        G((P) => ({
            ...P,
            selectedApiKeyOption: j
        }))
    }, F = $J.useCallback(() => {
        n("tengu_install_github_app_step_completed", {
            step: "api-key"
        }), G((j) => ({
            ...j,
            step: "oauth-flow"
        }))
    }, []), E = $J.useCallback((j) => {
        n("tengu_install_github_app_step_completed", {
            step: "oauth-flow"
        }), G((P) => ({
            ...P,
            apiKeyOrOAuthToken: j,
            useExistingKey: !1,
            secretName: "CLAUDE_CODE_OAUTH_TOKEN",
            authType: "oauth_token"
        })), Y(j, "CLAUDE_CODE_OAUTH_TOKEN")
    }, [Y]), z = $J.useCallback(() => {
        G((j) => ({
            ...j,
            step: "api-key"
        }))
    }, []), $ = (j) => {
        if (j && !/^[a-zA-Z0-9_]+$/.test(j)) return;
        G((P) => ({
            ...P,
            secretName: j
        }))
    }, L = (j) => {
        G((P) => ({
            ...P,
            useCurrentRepo: j,
            selectedRepoName: j ? P.currentRepo : ""
        }))
    }, N = (j) => {
        G((P) => ({
            ...P,
            useExistingKey: j
        }))
    }, M = (j) => {
        G((P) => ({
            ...P,
            useExistingSecret: j,
            secretName: j ? "ANTHROPIC_API_KEY" : ""
        }))
    }, R = async (j) => {
        if (j === "exit") {
            A.onDone("Installation cancelled by user");
            return
        }
        if (n("tengu_install_github_app_step_completed", {
                step: "check-existing-workflow"
            }), G((P) => ({
                ...P,
                workflowAction: j
            })), j === "skip" || j === "update")
            if (Q) await W();
            else G((P) => ({
                ...P,
                step: "api-key"
            }))
    };
    switch (x1(() => {
            if (B.step === "success" || B.step === "error") {
                if (B.step === "success") n("tengu_install_github_app_completed", {});
                A.onDone(B.step === "success" ? "GitHub Actions setup complete!" : B.error ? `Couldn't install GitHub App: ${B.error}
For manual setup instructions, see: ${nb}` : `GitHub App installation failed
For manual setup instructions, see: ${nb}`)
            }
        }), B.step) {
        case "check-gh":
            return $J.default.createElement(_59, null);
        case "warnings":
            return $J.default.createElement(r59, {
                warnings: B.warnings,
                onContinue: K
            });
        case "choose-repo":
            return $J.default.createElement(T59, {
                currentRepo: B.currentRepo,
                useCurrentRepo: B.useCurrentRepo,
                repoUrl: B.selectedRepoName,
                onRepoUrlChange: V,
                onToggleUseCurrentRepo: L,
                onSubmit: K
            });
        case "install-app":
            return $J.default.createElement(b59, {
                repoUrl: B.selectedRepoName,
                onSubmit: K
            });
        case "check-existing-workflow":
            return $J.default.createElement(a59, {
                repoName: B.selectedRepoName,
                onSelectAction: R
            });
        case "check-existing-secret":
            return $J.default.createElement(h59, {
                useExistingSecret: B.useExistingSecret,
                secretName: B.secretName,
                onToggleUseExistingSecret: M,
                onSecretNameChange: $,
                onSubmit: K
            });
        case "api-key":
            return $J.default.createElement(u59, {
                existingApiKey: Q,
                useExistingKey: B.useExistingKey,
                apiKeyOrOAuthToken: B.apiKeyOrOAuthToken,
                onApiKeyChange: H,
                onToggleUseExistingKey: N,
                onSubmit: K,
                onCreateOAuthToken: pU() ? F : void 0,
                selectedOption: B.selectedApiKeyOption,
                onSelectOption: D
            });
        case "creating":
            return $J.default.createElement(d59, {
                currentWorkflowInstallStep: B.currentWorkflowInstallStep,
                secretExists: B.secretExists,
                useExistingSecret: B.useExistingSecret,
                secretName: B.secretName,
                skipWorkflow: B.workflowAction === "skip",
                selectedWorkflows: B.selectedWorkflows
            });
        case "success":
            return $J.default.createElement(c59, {
                secretExists: B.secretExists,
                useExistingSecret: B.useExistingSecret,
                secretName: B.secretName,
                skipWorkflow: B.workflowAction === "skip"
            });
        case "error":
            return $J.default.createElement(i59, {
                error: B.error,
                errorReason: B.errorReason,
                errorInstructions: B.errorInstructions
            });
        case "select-workflows":
            return $J.default.createElement(t59, {
                defaultSelections: B.selectedWorkflows,
                onSubmit: (j) => {
                    if (n("tengu_install_github_app_step_completed", {
                            step: "select-workflows"
                        }), G((P) => ({
                            ...P,
                            selectedWorkflows: j
                        })), Q) W();
                    else G((P) => ({
                        ...P,
                        step: "api-key"
                    }))
                }
            });
        case "oauth-flow":
            return $J.default.createElement(G79, {
                onSuccess: E,
                onCancel: z
            })
    }
}
