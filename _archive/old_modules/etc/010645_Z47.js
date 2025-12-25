async function Z47(A) {
    try {
        let Q = aY();
        if (Q.error) return {
            success: !1
        };
        let B = {
                "Content-Type": "application/json",
                "User-Agent": Yi(),
                ...Q.headers
            },
            G = await SQ.post("https://api.anthropic.com/api/claude_cli_feedback", {
                content: JSON.stringify(A)
            }, {
                headers: B
            });
        if (G.status === 200) {
            let Z = G.data;
            if (Z?.feedback_id) return {
                success: !0,
                feedbackId: Z.feedback_id
            };
            return GH1(Error("Failed to submit feedback: request did not return feedback_id")), {
                success: !1
            }
        }
        return GH1(Error("Failed to submit feedback:" + G.status)), {
            success: !1
        }
    } catch (Q) {
        if (SQ.isAxiosError(Q) && Q.response?.status === 403) {
            let B = Q.response.data;
            if (B?.error?.type === "permission_error" && B?.error?.message?.includes("Custom data retention settings")) return GH1(Error("Cannot submit feedback because custom data retention settings are enabled")), {
                success: !1,
                isZdrOrg: !0
            }
        }
        return GH1(Q), {
            success: !1
        }
    }
}
