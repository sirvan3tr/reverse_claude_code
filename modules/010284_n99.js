function n99(A) {
    return {
        toolUseCount: A.toolUseCount,
        tokenCount: A.tokenCount,
        lastActivity: A.recentActivities.length > 0 ? A.recentActivities[A.recentActivities.length - 1] : void 0,
        recentActivities: [...A.recentActivities]
    }
}
