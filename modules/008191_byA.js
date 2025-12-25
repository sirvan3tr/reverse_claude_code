function byA(A, Q) {
    let B = Q?.abortController ?? (Q?.shareAbortController ? A.abortController : KS0(A.abortController)),
        G = Q?.getAppState ? Q.getAppState : Q?.shareAbortController ? A.getAppState : async () => {
            let Z = await A.getAppState();
            if (Z.toolPermissionContext.shouldAvoidPermissionPrompts) return Z;
            return {
                ...Z,
                toolPermissionContext: {
                    ...Z.toolPermissionContext,
                    shouldAvoidPermissionPrompts: !0
                }
            }
        };
    return {
        readFileState: k2A(Q?.readFileState ?? A.readFileState),
        nestedMemoryAttachmentTriggers: new Set,
        toolDecisions: void 0,
        pendingSteeringAttachments: void 0,
        abortController: B,
        getAppState: G,
        setAppState: Q?.shareSetAppState ? A.setAppState : () => {},
        setMessages: () => {},
        setInProgressToolUseIDs: () => {},
        setResponseLength: Q?.shareSetResponseLength ? A.setResponseLength : () => {},
        updateFileHistoryState: () => {},
        addNotification: void 0,
        setToolJSX: void 0,
        setStreamMode: void 0,
        setSpinnerMessage: void 0,
        setSpinnerColor: void 0,
        setSpinnerShimmerColor: void 0,
        setSDKStatus: void 0,
        openMessageSelector: void 0,
        options: Q?.options ?? A.options,
        messages: Q?.messages ?? A.messages,
        agentId: Q?.agentId ?? hBA(),
        queryTracking: {
            chainId: yg5(),
            depth: (A.queryTracking?.depth ?? -1) + 1
        },
        fileReadingLimits: A.fileReadingLimits,
        userModified: A.userModified,
        criticalSystemReminder_EXPERIMENTAL: Q?.criticalSystemReminder_EXPERIMENTAL
    }
}
