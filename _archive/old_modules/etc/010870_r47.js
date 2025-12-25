async function r47(A, Q, B, G, Z, Y, J) {
    let X = await WQ("gh", ["api", `repos/${A}/contents/${B}`, "--jq", ".sha"]),
        I = null;
    if (X.code === 0) I = X.stdout.trim();
    let W = G;
    if (Z === "CLAUDE_CODE_OAUTH_TOKEN") W = G.replace(/anthropic_api_key: \$\{\{ secrets\.ANTHROPIC_API_KEY \}\}/g, "claude_code_oauth_token: ${{ secrets.CLAUDE_CODE_OAUTH_TOKEN }}");
    else if (Z !== "ANTHROPIC_API_KEY") W = G.replace(/anthropic_api_key: \$\{\{ secrets\.ANTHROPIC_API_KEY \}\}/g, `anthropic_api_key: \${{ secrets.${Z} }}`);
    let K = Buffer.from(W).toString("base64"),
        V = ["api", "--method", "PUT", `repos/${A}/contents/${B}`, "-f", `message=${I?`"Update ${Y}"`:`"${Y}"`}`, "-f", `content=${K}`, "-f", `branch=${Q}`];
    if (I) V.push("-f", `sha=${I}`);
    let H = await WQ("gh", V);
    if (H.code !== 0) {
        if (H.stderr.includes("422") && H.stderr.includes("sha")) throw n("tengu_setup_github_actions_failed", {
            reason: "failed_to_create_workflow_file",
            exit_code: H.code,
            ...J
        }), Error(`Failed to create workflow file ${B}: A Claude workflow file already exists in this repository. Please remove it first or update it manually.`);
        n("tengu_setup_github_actions_failed", {
            reason: "failed_to_create_workflow_file",
            exit_code: H.code,
            ...J
        });
        let D = `

Need help? Common issues:
` + `• Permission denied → Run: gh auth refresh -h github.com -s repo,workflow
` + `• Not authorized → Ensure you have admin access to the repository
` + "• For manual setup → Visit: https://github.com/anthropics/claude-code-action";
        throw Error(`Failed to create workflow file ${B}: ${H.stderr}${D}`)
    }
}
