function At5(A) {
    try {
        return A.renderToolUseQueuedMessage?.()
    } catch (Q) {
        return t(Error(`Error rendering tool use queued message for ${A.name}: ${Q}`)), null
    }
}
