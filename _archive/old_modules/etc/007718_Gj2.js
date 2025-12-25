async function Gj2(A, Q, B) {
    try {
        let G = aY();
        if (G.error) return;
        let Z = {
                "Content-Type": "application/json",
                "User-Agent": ZW(),
                ...G.headers
            },
            Y = {
                vcs_type: "github",
                vcs_host: Q,
                vcs_username: A,
                git_user_email: B
            },
            J = "https://api.anthropic.com/api/claude_code/link_vcs_account";
        await SQ.post(J, Y, {
            headers: Z,
            timeout: 5000
        })
    } catch (G) {}
}
