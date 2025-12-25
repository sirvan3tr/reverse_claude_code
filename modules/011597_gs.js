function gs() {
    return {
        settings: v5(),
        tasks: {},
        verbose: !1,
        mainLoopModel: null,
        mainLoopModelForSession: null,
        statusLineText: void 0,
        showExpandedTodos: !1,
        toolPermissionContext: {
            ...TN(),
            mode: "default"
        },
        agent: void 0,
        agentDefinitions: {
            activeAgents: [],
            allAgents: []
        },
        fileHistory: {
            snapshots: [],
            trackedFiles: new Set
        },
        mcp: {
            clients: [],
            tools: [],
            commands: [],
            resources: {}
        },
        plugins: {
            enabled: [],
            disabled: [],
            commands: [],
            agents: [],
            errors: [],
            installationStatus: {
                marketplaces: [],
                plugins: []
            }
        },
        todos: {},
        notifications: {
            current: null,
            queue: []
        },
        elicitation: {
            queue: []
        },
        thinkingEnabled: OX1(),
        promptSuggestionEnabled: qX1(),
        feedbackSurvey: {
            timeLastShown: null,
            submitCountAtLastAppearance: null
        },
        sessionHooks: {},
        inbox: {
            messages: []
        },
        workerPermissions: {
            queue: [],
            selectedIndex: 0
        },
        workerSandboxPermissions: {
            queue: [],
            selectedIndex: 0
        },
        pendingWorkerRequest: null,
        pendingSandboxRequest: null,
        promptSuggestion: {
            text: null,
            promptId: null,
            shownAt: 0,
            acceptedAt: 0,
            generationRequestId: null
        },
        promptCoaching: {
            tip: null,
            shownAt: 0
        },
        queuedCommands: [],
        gitDiff: {
            stats: null,
            perFileStats: new Map,
            hunks: new Map,
            lastUpdated: 0
        }
    }
}

