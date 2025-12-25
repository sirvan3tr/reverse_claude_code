async function Er(A, Q) {
    k(`Resuming code session ID: ${A}`);
    try {
        let B = d6()?.accessToken;
        if (!B) throw n("tengu_teleport_resume_error", {
            error_type: "no_access_token"
        }), Error("Claude Code web sessions require authentication with a Claude.ai account. API key authentication is not sufficient. Please run /login to authenticate, or check your authentication status with /status.");
        let G = await By();
        if (!G) throw n("tengu_teleport_resume_error", {
            error_type: "no_org_uuid"
        }), Error("Unable to get organization UUID for constructing session URL");
        Q?.("validating");
        let Z = await RTA(A),
            Y = await CH0(Z);
        switch (Y.status) {
            case "match":
            case "no_repo_required":
                break;
            case "not_in_repo":
                throw n("tengu_teleport_error_repo_not_in_git_dir_sessions_api", {
                    sessionId: A
                }), new DV(`You must run claude --teleport ${A} from a checkout of ${Y.sessionRepo}.`, V1.red(`You must run claude --teleport ${A} from a checkout of ${V1.bold(Y.sessionRepo)}.
`));
            case "mismatch":
                throw n("tengu_teleport_error_repo_mismatch_sessions_api", {
                    sessionId: A
                }), new DV(`You must run claude --teleport ${A} from a checkout of ${Y.sessionRepo}.
This repo is ${Y.currentRepo}.`, V1.red(`You must run claude --teleport ${A} from a checkout of ${V1.bold(Y.sessionRepo)}.
This repo is ${V1.bold(Y.currentRepo)}.
`));
            case "error":
                throw new DV(Y.errorMessage || "Failed to validate session repository", V1.red(`Error: ${Y.errorMessage||"Failed to validate session repository"}
`));
            default: {
                let J = Y.status;
                throw Error(`Unhandled repo validation status: ${J}`)
            }
        }
        return await Wx5(A, G, B, Q, Z)
    } catch (B) {
        if (B instanceof DV) throw B;
        let G = B instanceof Error ? B : Error(String(B));
        throw t(G), n("tengu_teleport_resume_error", {
            error_type: "resume_session_id_catch"
        }), new DV(G.message, V1.red(`Error: ${G.message}
`))
    }
}
