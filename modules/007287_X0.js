var _X0 = U((aV2) => {
    Object.defineProperty(aV2, "__esModule", {
        value: !0
    });
    aV2.createExportMetricsServiceRequest = aV2.toMetric = aV2.toScopeMetrics = aV2.toResourceMetrics = void 0;
    var dV2 = y9(),
        XVA = fo(),
        pV2 = mV2(),
        XD5 = kG1(),
        vSA = bG1();

    function lV2(A, Q) {
        let B = (0, XD5.getOtlpEncoder)(Q),
            G = (0, vSA.createResource)(A.resource);
        return {
            resource: G,
            schemaUrl: G.schemaUrl,
            scopeMetrics: iV2(A.scopeMetrics, B)
        }
    }
    aV2.toResourceMetrics = lV2;

    function iV2(A, Q) {
        return Array.from(A.map((B) => ({
            scope: (0, vSA.createInstrumentationScope)(B.scope),
            metrics: B.metrics.map((G) => nV2(G, Q)),
            schemaUrl: B.scope.schemaUrl
        })))
    }
    aV2.toScopeMetrics = iV2;

    function nV2(A, Q) {
        let B = {
                name: A.descriptor.name,
                description: A.descriptor.description,
                unit: A.descriptor.unit
            },
            G = VD5(A.aggregationTemporality);
        switch (A.dataPointType) {
            case XVA.DataPointType.SUM:
                B.sum = {
                    aggregationTemporality: G,
                    isMonotonic: A.isMonotonic,
                    dataPoints: cV2(A, Q)
                };
                break;
            case XVA.DataPointType.GAUGE:
                B.gauge = {
                    dataPoints: cV2(A, Q)
                };
                break;
            case XVA.DataPointType.HISTOGRAM:
                B.histogram = {
                    aggregationTemporality: G,
                    dataPoints: WD5(A, Q)
                };
                break;
            case XVA.DataPointType.EXPONENTIAL_HISTOGRAM:
                B.exponentialHistogram = {
                    aggregationTemporality: G,
                    dataPoints: KD5(A, Q)
                };
                break
        }
        return B
    }
    aV2.toMetric = nV2;

    function ID5(A, Q, B) {
        let G = {
            attributes: (0, vSA.toAttributes)(A.attributes),
            startTimeUnixNano: B.encodeHrTime(A.startTime),
            timeUnixNano: B.encodeHrTime(A.endTime)
        };
        switch (Q) {
            case dV2.ValueType.INT:
                G.asInt = A.value;
                break;
            case dV2.ValueType.DOUBLE:
                G.asDouble = A.value;
                break
        }
        return G
    }

    function cV2(A, Q) {
        return A.dataPoints.map((B) => {
            return ID5(B, A.descriptor.valueType, Q)
        })
    }

    function WD5(A, Q) {
        return A.dataPoints.map((B) => {
            let G = B.value;
            return {
                attributes: (0, vSA.toAttributes)(B.attributes),
                bucketCounts: G.buckets.counts,
                explicitBounds: G.buckets.boundaries,
                count: G.count,
                sum: G.sum,
                min: G.min,
                max: G.max,
                startTimeUnixNano: Q.encodeHrTime(B.startTime),
                timeUnixNano: Q.encodeHrTime(B.endTime)
            }
        })
    }

    function KD5(A, Q) {
        return A.dataPoints.map((B) => {
            let G = B.value;
            return {
                attributes: (0, vSA.toAttributes)(B.attributes),
                count: G.count,
                min: G.min,
                max: G.max,
                sum: G.sum,
                positive: {
                    offset: G.positive.offset,
                    bucketCounts: G.positive.bucketCounts
                },
                negative: {
                    offset: G.negative.offset,
                    bucketCounts: G.negative.bucketCounts
                },
                scale: G.scale,
                zeroCount: G.zeroCount,
                startTimeUnixNano: Q.encodeHrTime(B.startTime),
                timeUnixNano: Q.encodeHrTime(B.endTime)
            }
        })
    }

    function VD5(A) {
        switch (A) {
            case XVA.AggregationTemporality.DELTA:
                return pV2.EAggregationTemporality.AGGREGATION_TEMPORALITY_DELTA;
            case XVA.AggregationTemporality.CUMULATIVE:
                return pV2.EAggregationTemporality.AGGREGATION_TEMPORALITY_CUMULATIVE
        }
    }

    function HD5(A, Q) {
        return {
            resourceMetrics: A.map((B) => lV2(B, Q))
        }
    }
    aV2.createExportMetricsServiceRequest = HD5
});
