function k29(A) {
    d0((Q) => {
        let B = Q.lspRecommendationNeverPlugins ?? [];
        if (B.includes(A)) return Q;
        return {
            ...Q,
            lspRecommendationNeverPlugins: [...B, A]
        }
    }), k(`[lspRecommendation] Added ${A} to never suggest`)
}

