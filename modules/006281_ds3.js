function ds3(A, Q) {
    return {
        date: A.modified,
        messages: [],
        fullPath: A.fullPath,
        value: Q,
        created: new Date(A.created),
        modified: new Date(A.modified),
        firstPrompt: A.firstPrompt,
        messageCount: A.messageCount,
        isSidechain: A.isSidechain,
        sessionId: A.sessionId,
        leafUuid: A.leafUuid,
        summary: A.summary,
        customTitle: A.customTitle,
        tag: A.tag,
        gitBranch: A.gitBranch,
        projectPath: A.projectPath
    }
}

