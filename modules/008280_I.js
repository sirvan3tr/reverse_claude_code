function I_(A, Q) {
    hv2.useEffect(() => {
        n("tengu_tool_use_show_permission_request", {
            messageID: A.assistantMessage.message.id,
            toolName: A.tool.name,
            isMcp: A.tool.isMcp ?? !1,
            decisionReasonType: A.permissionResult.decisionReason?.type,
            sandboxEnabled: _B.isSandboxingEnabled()
        }), Promise.resolve(Q.language_name).then((G) => {
            bV({
                completion_type: Q.completion_type,
                event: "response",
                metadata: {
                    language_name: G,
                    message_id: A.assistantMessage.message.id,
                    platform: DQ.platform
                }
            })
        })
    }, [A, Q])
}
