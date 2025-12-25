var F5Q = U((D5Q) => {
    Object.defineProperty(D5Q, "__esModule", {
        value: !0
    });
    var Y5Q = CQ(),
        J5Q = XK(),
        X5Q = vO(),
        OF4 = DU(),
        ApA = NCA(),
        I5Q = Z5Q();

    function QpA(A, Q, B, G = {}) {
        let Z = X5Q.getClient(),
            Y = X5Q.getCurrentScope();
        if (Z) {
            if (!Z.metricsAggregator) {
                J5Q.DEBUG_BUILD && Y5Q.logger.warn("No metrics aggregator enabled. Please add the MetricsAggregator integration to use metrics APIs");
                return
            }
            let {
                unit: J,
                tags: X,
                timestamp: I
            } = G, {
                release: W,
                environment: K
            } = Z.getOptions(), V = Y.getTransaction(), H = {};
            if (W) H.release = W;
            if (K) H.environment = K;
            if (V) H.transaction = OF4.spanToJSON(V).description || "";
            J5Q.DEBUG_BUILD && Y5Q.logger.log(`Adding value of ${B} to ${A} metric ${Q}`), Z.metricsAggregator.add(A, Q, B, J, {
                ...H,
                ...X
            }, I)
        }
    }

    function W5Q(A, Q = 1, B) {
        QpA(ApA.COUNTER_METRIC_TYPE, A, Q, B)
    }

    function K5Q(A, Q, B) {
        QpA(ApA.DISTRIBUTION_METRIC_TYPE, A, Q, B)
    }

    function V5Q(A, Q, B) {
        QpA(ApA.SET_METRIC_TYPE, A, Q, B)
    }

    function H5Q(A, Q, B) {
        QpA(ApA.GAUGE_METRIC_TYPE, A, Q, B)
    }
    var MF4 = {
        increment: W5Q,
        distribution: K5Q,
        set: V5Q,
        gauge: H5Q,
        MetricsAggregator: I5Q.MetricsAggregator,
        metricsAggregatorIntegration: I5Q.metricsAggregatorIntegration
    };
    D5Q.distribution = K5Q;
    D5Q.gauge = H5Q;
    D5Q.increment = W5Q;
    D5Q.metrics = MF4;
    D5Q.set = V5Q
});
