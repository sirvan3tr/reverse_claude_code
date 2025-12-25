function xF0() {
    return {
        ...process.env.ANTHROPIC_BASE_URL ? {
            baseUrl: process.env.ANTHROPIC_BASE_URL
        } : {},
        ...process.env.ANTHROPIC_MODEL ? {
            envModel: process.env.ANTHROPIC_MODEL
        } : {},
        ...process.env.ANTHROPIC_SMALL_FAST_MODEL ? {
            envSmallFastModel: process.env.ANTHROPIC_SMALL_FAST_MODEL
        } : {}
    }
}

