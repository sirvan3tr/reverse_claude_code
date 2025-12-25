async function d_8() {
    let A = ym1();
    if (!A) return null;
    if (RsQ()) {
        if (!uZ(!0) && !q9()) {
            let B = Error(`Security: awsCredentialExport executed before workspace trust is confirmed. If you see this message, post in ${{ISSUES_EXPLAINER:"report the issue at https://github.com/anthropics/claude-code/issues",PACKAGE_URL:"@anthropic-ai/claude-code",README_URL:"https://code.claude.com/docs/en/overview",VERSION:"2.0.76",FEEDBACK_CHANNEL:"https://github.com/anthropics/claude-code/issues",BUILD_TIME:"2025-12-22T23:56:12Z"}.FEEDBACK_CHANNEL}.`);
            return OO("awsCredentialExport invoked before trust check", B), n("tengu_awsCredentialExport_missing_trust", {}), null
        }
    }
    try {
        return k("Fetching AWS caller identity for credential export command"), await Pm1(), k("Fetched AWS caller identity, skipping AWS credential export command"), null
    } catch {
        try {
            k("Running AWS credential export command");
            let Q = xZ(A)?.toString().trim();
            if (!Q) throw Error("awsCredentialExport did not return a valid value");
            let B = JSON.parse(Q);
            if (!CsQ(B)) throw Error("awsCredentialExport did not return valid AWS STS output structure");
            return k("AWS credentials retrieved from awsCredentialExport"), {
                accessKeyId: B.Credentials.AccessKeyId,
                secretAccessKey: B.Credentials.SecretAccessKey,
                sessionToken: B.Credentials.SessionToken
            }
        } catch (Q) {
            let B = V1.red("Error getting AWS credentials from awsCredentialExport (in settings or ~/.claude.json):");
            if (Q instanceof Error && "stderr" in Q) console.error(B, String(Q.stderr));
            else if (Q instanceof Error) console.error(B, Q.message);
            else console.error(B, Q);
            return null
        }
    }
}

