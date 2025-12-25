function QmA(A, Q) {
    if (Q.stack.evaluatedFeatures.has(A)) return Pc(Q, A, null, "cyclicPrerequisite");
    Q.stack.evaluatedFeatures.add(A), Q.stack.id = A;
    let B = $A4(Q);
    if (B.has(A)) return Pc(Q, A, B.get(A), "override");
    if (!Q.global.features || !Q.global.features[A]) return Pc(Q, A, null, "unknownFeature");
    let G = Q.global.features[A];
    if (G.rules) {
        let Z = new Set(Q.stack.evaluatedFeatures);
        A: for (let Y of G.rules) {
            if (Y.parentConditions)
                for (let I of Y.parentConditions) {
                    Q.stack.evaluatedFeatures = new Set(Z);
                    let W = QmA(I.id, Q);
                    if (W.source === "cyclicPrerequisite") return Pc(Q, A, null, "cyclicPrerequisite");
                    let K = {
                        value: W.value
                    };
                    if (!Tc(K, I.condition || {})) {
                        if (I.gate) return Pc(Q, A, null, "prerequisite");
                        continue A
                    }
                }
            if (Y.filters && FAQ(Y.filters, Q)) continue;
            if ("force" in Y) {
                if (Y.condition && !DAQ(Y.condition, Q)) continue;
                if (!qA4(Q, Y.seed || A, Y.hashAttribute, Q.user.saveStickyBucketAssignmentDoc && !Y.disableStickyBucketing ? Y.fallbackAttribute : void 0, Y.range, Y.coverage, Y.hashVersion)) continue;
                if (Y.tracks) Y.tracks.forEach((I) => {
                    if (!VAQ(Q, I.experiment, I.result).length && Q.global.saveDeferredTrack) Q.global.saveDeferredTrack({
                        experiment: I.experiment,
                        result: I.result
                    })
                });
                return Pc(Q, A, Y.force, "force", Y.id)
            }
            if (!Y.variations) continue;
            let J = {
                variations: Y.variations,
                key: Y.key || A
            };
            if ("coverage" in Y) J.coverage = Y.coverage;
            if (Y.weights) J.weights = Y.weights;
            if (Y.hashAttribute) J.hashAttribute = Y.hashAttribute;
            if (Y.fallbackAttribute) J.fallbackAttribute = Y.fallbackAttribute;
            if (Y.disableStickyBucketing) J.disableStickyBucketing = Y.disableStickyBucketing;
            if (Y.bucketVersion !== void 0) J.bucketVersion = Y.bucketVersion;
            if (Y.minBucketVersion !== void 0) J.minBucketVersion = Y.minBucketVersion;
            if (Y.namespace) J.namespace = Y.namespace;
            if (Y.meta) J.meta = Y.meta;
            if (Y.ranges) J.ranges = Y.ranges;
            if (Y.name) J.name = Y.name;
            if (Y.phase) J.phase = Y.phase;
            if (Y.seed) J.seed = Y.seed;
            if (Y.hashVersion) J.hashVersion = Y.hashVersion;
            if (Y.filters) J.filters = Y.filters;
            if (Y.condition) J.condition = Y.condition;
            let {
                result: X
            } = BmA(J, A, Q);
            if (Q.global.onExperimentEval && Q.global.onExperimentEval(J, X), X.inExperiment && !X.passthrough) return Pc(Q, A, X.value, "experiment", Y.id, J, X)
        }
    }
    return Pc(Q, A, G.defaultValue === void 0 ? null : G.defaultValue, "defaultValue")
}

