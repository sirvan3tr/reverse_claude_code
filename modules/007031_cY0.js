function cY0(A, Q, B) {
    if (A instanceof Ov || A instanceof SC && A.message.toLowerCase().includes("timeout")) return eJ({
        content: u71,
        error: "unknown"
    });
    if (A instanceof Error && A.message.includes(y2A)) return eJ({
        content: y2A,
        error: "rate_limit"
    });
    if (A instanceof F9 && A.status === 429 && bKA(zB())) {
        let G = A.headers?.get?.("anthropic-ratelimit-unified-representative-claim"),
            Z = A.headers?.get?.("anthropic-ratelimit-unified-overage-status");
        if (G || Z) {
            let Y = {
                    status: "rejected",
                    unifiedRateLimitFallbackAvailable: !1,
                    isUsingOverage: !1
                },
                J = A.headers?.get?.("anthropic-ratelimit-unified-reset");
            if (J) Y.resetsAt = Number(J);
            if (G) Y.rateLimitType = G;
            if (Z) Y.overageStatus = Z;
            let X = A.headers?.get?.("anthropic-ratelimit-unified-overage-reset");
            if (X) Y.overageResetsAt = Number(X);
            let I = A.headers?.get?.("anthropic-ratelimit-unified-overage-disabled-reason");
            if (I) Y.overageDisabledReason = I;
            let W = bY0(Y, Q);
            if (W) return eJ({
                content: W,
                error: "rate_limit"
            });
            return eJ({
                content: v2A,
                error: "rate_limit"
            })
        }
        return eJ({
            content: `${SV}: Rate limit reached`,
            error: "rate_limit"
        })
    }
    if (A instanceof Error && A.message.toLowerCase().includes("prompt is too long")) return eJ({
        content: uKA,
        error: "invalid_request"
    });
    if (A instanceof Error && /maximum of \d+ PDF pages/.test(A.message)) return eJ({
        content: qX5,
        error: "invalid_request"
    });
    if (A instanceof Error && A.message.includes("The PDF specified is password protected")) return eJ({
        content: NX5,
        error: "invalid_request"
    });
    if (A instanceof F9 && A.status === 400 && A.message.includes("image exceeds") && A.message.includes("maximum")) return eJ({
        content: LX5
    });
    if (A instanceof F9 && A.status === 400 && A.message.includes("`tool_use` ids were found without `tool_result` blocks immediately after")) {
        if (B?.messages && B?.messagesForAPI) {
            let G = A.message.match(/toolu_[a-zA-Z0-9]+/),
                Z = G ? G[0] : null;
            if (Z) MX5(Z, B.messages, B.messagesForAPI)
        } {
            let Z = q9() ? "" : " Run /rewind to recover the conversation.";
            return eJ({
                content: "API Error: 400 due to tool use concurrency issues." + Z,
                error: "invalid_request"
            })
        }
    }
    if (A instanceof F9 && A.status === 400 && A.message.includes("unexpected `tool_use_id` found in `tool_result`")) n("tengu_unexpected_tool_result", {});
    if (zB() && A instanceof F9 && A.status === 400 && A.message.toLowerCase().includes("invalid model name") && (UZA(Q) || Q === "opus")) return eJ({
        content: "Claude Opus is not available with the Claude Pro plan. If you have updated your subscription plan recently, run /logout and /login for the plan to take effect.",
        error: "invalid_request"
    });
    if (A instanceof Error && A.message.includes("Your credit balance is too low")) return eJ({
        content: b71,
        error: "billing_error"
    });
    if (A instanceof Error && A.message.toLowerCase().includes("x-api-key")) {
        let {
            source: G
        } = nE();
        return eJ({
            error: "authentication_failed",
            content: G === "ANTHROPIC_API_KEY" || G === "apiKeyHelper" ? h71 : f71
        })
    }
    if (A instanceof F9 && A.status === 403 && A.message.includes("OAuth token has been revoked")) return eJ({
        error: "authentication_failed",
        content: g71
    });
    if (A instanceof F9 && (A.status === 401 || A.status === 403) && A.message.includes("OAuth authentication is currently not allowed for this organization")) return eJ({
        error: "authentication_failed",
        content: OX5
    });
    if (A instanceof F9 && (A.status === 401 || A.status === 403)) return eJ({
        error: "authentication_failed",
        content: `${SV}: ${A.message} · Please run /login`
    });
    if (F0(process.env.CLAUDE_CODE_USE_BEDROCK) && A instanceof Error && A.message.toLowerCase().includes("model id")) return eJ({
        content: `${SV} (${Q}): ${A.message}`,
        error: "invalid_request"
    });
    if (A instanceof Error) return eJ({
        content: `${SV}: ${A.message}`,
        error: "unknown"
    });
    return eJ({
        content: SV,
        error: "unknown"
    })
}

