async function wW7() {
    try {
        let A = ["https://api.anthropic.com/api/hello", "https://console.anthropic.com/v1/oauth/hello"],
            Q = async (Z) => {
                try {
                    let Y = await SQ.get(Z, {
                        headers: {
                            "User-Agent": Yi()
                        }
                    });
                    if (Y.status !== 200) return {
                        success: !1,
                        error: `Failed to connect to ${new URL(Z).hostname}: Status ${Y.status}`
                    };
                    return {
                        success: !0
                    }
                } catch (Y) {
                    return {
                        success: !1,
                        error: `Failed to connect to ${new URL(Z).hostname}: ${Y instanceof Error?Y.code||Y.message:String(Y)}`
                    }
                }
            }, G = (await Promise.all(A.map(Q))).find((Z) => !Z.success);
        if (G) n("tengu_preflight_check_failed", {
            isConnectivityError: !1,
            hasErrorMessage: !!G.error
        });
        return G || {
            success: !0
        }
    } catch (A) {
        return t(A), n("tengu_preflight_check_failed", {
            isConnectivityError: !0
        }), {
            success: !1,
            error: `Connectivity check error: ${A instanceof Error?A.code||A.message:String(A)}`
        }
    }
}

