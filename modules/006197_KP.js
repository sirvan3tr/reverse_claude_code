async function KP() {
    let A = d6()?.accessToken;
    if (A === void 0) throw Error("Claude Code web sessions require authentication with a Claude.ai account. API key authentication is not sufficient. Please run /login to authenticate, or check your authentication status with /status.");
    let Q = await By();
    if (!Q) throw Error("Unable to get organization UUID");
    return {
        accessToken: A,
        orgUUID: Q
    }
}
