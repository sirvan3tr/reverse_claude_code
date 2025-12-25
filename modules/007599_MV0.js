async function MV0({
    clearOnboarding: A = !1
}) {
    await sO2(), TsQ(), tq().delete(), bY1(), d0((B) => {
        let G = {
            ...B
        };
        if (A) {
            if (G.hasCompletedOnboarding = !1, G.subscriptionNoticeCount = 0, G.hasAvailableSubscription = !1, G.customApiKeyResponses?.approved) G.customApiKeyResponses = {
                ...G.customApiKeyResponses,
                approved: []
            }
        }
        return G.oauthAccount = void 0, G
    })
}
