function _YB(A) {
    if (!WNA()) return;
    if (!INA) return;
    let Q = Ug(),
        B = {
            event_type: "GrowthbookExperimentEvent",
            event_id: MYB(),
            experiment_id: A.experimentId,
            variation_id: A.variationId,
            ...Q && {
                device_id: Q
            },
            ...A.userAttributes && {
                session_id: A.userAttributes.sessionId,
                user_attributes: JSON.stringify(A.userAttributes)
            },
            ...A.experimentMetadata && {
                experiment_metadata: JSON.stringify(A.experimentMetadata)
            },
            environment: Ho8()
        };
    INA.emit({
        body: "growthbook_experiment",
        attributes: B
    })
}

