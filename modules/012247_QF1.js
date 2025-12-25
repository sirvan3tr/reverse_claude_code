async function QF1(A, Q, B, G, Z, Y) {
    let J = process.version.match(/^v(\d+)\./)?.[1];
    if (!J || parseInt(J) < 18) console.error(V1.bold.red("Error: Claude Code requires Node.js version 18 or higher.")), process.exit(1);
    if (Y) gq(tN(Y));
    $M0();
    try {
        let K = await ZA1();
        if (K.status === "restored") console.log(V1.yellow("Detected an interrupted Terminal.app setup. Your original settings have been restored. You may need to restart Terminal.app for the changes to take effect."));
        else if (K.status === "failed") console.error(V1.red(`Failed to restore Terminal.app settings. Please manually restore your original settings with: defaults import com.apple.Terminal ${K.backupPath}.`))
    } catch (K) {
        t(K instanceof Error ? K : Error(String(K)))
    }
    if (kL(A), AI9(), iV9(), oV9(), Bv2(), Hv2(), aH9(), tI9(), eC0(), A$0(), a29(), q12(vK(nQ())), x9("setup_before_prefetch"), dV9(), $K9(), Lb(t1()), HV1(), Vo(), a62(), lK(), nK7(), DD9(), Ig(), HiQ(), HD9(), _sQ(q9()), F0(process.env.CLAUDE_CODE_USE_BEDROCK) && !F0(process.env.CLAUDE_CODE_SKIP_BEDROCK_AUTH)) jsQ();
    AkA().catch((K) => t(K)), dKA([], h0()), qCB(), x9("setup_after_prefetch");
    let {
        hasReleaseNotes: X
    } = NkA(b1().lastReleaseNotesSeen);
    if (X) await nr2();
    let I = r9();
    if (setTimeout(() => I.abort(), 3000), HuA(t1(), I.signal, []), Q === "bypassPermissions" || B) {
        if (process.platform !== "win32" && typeof process.getuid === "function" && process.getuid() === 0 && !process.env.IS_SANDBOX) console.error("--dangerously-skip-permissions cannot be used with root/sudo privileges for security reasons"), process.exit(1)
    }
    let W = dG();
    if (W.lastCost !== void 0 && W.lastDuration !== void 0) n("tengu_exit", {
        last_session_cost: W.lastCost,
        last_session_api_duration: W.lastAPIDuration,
        last_session_tool_duration: W.lastToolDuration,
        last_session_duration: W.lastDuration,
        last_session_lines_added: W.lastLinesAdded,
        last_session_lines_removed: W.lastLinesRemoved,
        last_session_total_input_tokens: W.lastTotalInputTokens,
        last_session_total_output_tokens: W.lastTotalOutputTokens,
        last_session_total_cache_creation_input_tokens: W.lastTotalCacheCreationInputTokens,
        last_session_total_cache_read_input_tokens: W.lastTotalCacheReadInputTokens,
        last_session_id: W.lastSessionId
    })
}

