var QX0 = U((OK2) => {
    Object.defineProperty(OK2, "__esModule", {
        value: !0
    });
    OK2.OTLPMetricExporterBase = OK2.LowMemoryTemporalitySelector = OK2.DeltaTemporalitySelector = OK2.CumulativeTemporalitySelector = void 0;
    var DH5 = O3(),
        uK = fo(),
        NK2 = oJ0(),
        FH5 = mk(),
        EH5 = y9(),
        zH5 = () => uK.AggregationTemporality.CUMULATIVE;
    OK2.CumulativeTemporalitySelector = zH5;
    var CH5 = (A) => {
        switch (A) {
            case uK.InstrumentType.COUNTER:
            case uK.InstrumentType.OBSERVABLE_COUNTER:
            case uK.InstrumentType.GAUGE:
            case uK.InstrumentType.HISTOGRAM:
            case uK.InstrumentType.OBSERVABLE_GAUGE:
                return uK.AggregationTemporality.DELTA;
            case uK.InstrumentType.UP_DOWN_COUNTER:
            case uK.InstrumentType.OBSERVABLE_UP_DOWN_COUNTER:
                return uK.AggregationTemporality.CUMULATIVE
        }
    };
    OK2.DeltaTemporalitySelector = CH5;
    var $H5 = (A) => {
        switch (A) {
            case uK.InstrumentType.COUNTER:
            case uK.InstrumentType.HISTOGRAM:
                return uK.AggregationTemporality.DELTA;
            case uK.InstrumentType.GAUGE:
            case uK.InstrumentType.UP_DOWN_COUNTER:
            case uK.InstrumentType.OBSERVABLE_UP_DOWN_COUNTER:
            case uK.InstrumentType.OBSERVABLE_COUNTER:
            case uK.InstrumentType.OBSERVABLE_GAUGE:
                return uK.AggregationTemporality.CUMULATIVE
        }
    };
    OK2.LowMemoryTemporalitySelector = $H5;

    function UH5() {
        let A = ((0, DH5.getStringFromEnv)("OTEL_EXPORTER_OTLP_METRICS_TEMPORALITY_PREFERENCE") ?? "cumulative").toLowerCase();
        if (A === "cumulative") return OK2.CumulativeTemporalitySelector;
        if (A === "delta") return OK2.DeltaTemporalitySelector;
        if (A === "lowmemory") return OK2.LowMemoryTemporalitySelector;
        return EH5.diag.warn(`OTEL_EXPORTER_OTLP_METRICS_TEMPORALITY_PREFERENCE is set to '${A}', but only 'cumulative' and 'delta' are allowed. Using default ('cumulative') instead.`), OK2.CumulativeTemporalitySelector
    }

    function wH5(A) {
        if (A != null) {
            if (A === NK2.AggregationTemporalityPreference.DELTA) return OK2.DeltaTemporalitySelector;
            else if (A === NK2.AggregationTemporalityPreference.LOWMEMORY) return OK2.LowMemoryTemporalitySelector;
            return OK2.CumulativeTemporalitySelector
        }
        return UH5()
    }
    var qH5 = Object.freeze({
        type: uK.AggregationType.DEFAULT
    });

    function NH5(A) {
        return A?.aggregationPreference ?? (() => qH5)
    }
    class LK2 extends FH5.OTLPExporterBase {
        _aggregationTemporalitySelector;
        _aggregationSelector;
        constructor(A, Q) {
            super(A);
            this._aggregationSelector = NH5(Q), this._aggregationTemporalitySelector = wH5(Q?.temporalityPreference)
        }
        selectAggregation(A) {
            return this._aggregationSelector(A)
        }
        selectAggregationTemporality(A) {
            return this._aggregationTemporalitySelector(A)
        }
    }
    OK2.OTLPMetricExporterBase = LK2
});
