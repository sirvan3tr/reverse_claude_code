function pD9(A) {
    let Q = A.find((B) => B.name === "claude-vscode");
    if (Q && Q.type === "connected") {
        Q.client.setNotificationHandler(EK7, async (G) => {
            let {
                eventName: Z,
                eventData: Y
            } = G.params;
            n(`tengu_vscode_${Z}`, Y)
        });
        let B = {
            tengu_vscode_review_upsell: Wg("tengu_vscode_review_upsell"),
            tengu_year_end_2025_campaign_promo: Wg("tengu_year_end_2025_campaign_promo")
        };
        Q.client.notification({
            method: "experiment_gates",
            params: {
                gates: B
            }
        })
    }
}
