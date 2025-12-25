var dW2 = U((uW2) => {
    Object.defineProperty(uW2, "__esModule", {
        value: !0
    });
    uW2.View = void 0;
    var RV5 = OG1(),
        fW2 = LG1(),
        _V5 = xW2(),
        jV5 = bW2(),
        hW2 = MSA();

    function TV5(A) {
        return A.instrumentName == null && A.instrumentType == null && A.instrumentUnit == null && A.meterName == null && A.meterVersion == null && A.meterSchemaUrl == null
    }

    function PV5(A) {
        if (TV5(A)) throw Error("Cannot create view with no selector arguments supplied");
        if (A.name != null && (A?.instrumentName == null || RV5.PatternPredicate.hasWildcard(A.instrumentName))) throw Error("Views with a specified name must be declared with an instrument selector that selects at most one instrument per meter.")
    }
    class gW2 {
        name;
        description;
        aggregation;
        attributesProcessor;
        instrumentSelector;
        meterSelector;
        aggregationCardinalityLimit;
        constructor(A) {
            if (PV5(A), A.attributesProcessors != null) this.attributesProcessor = (0, fW2.createMultiAttributesProcessor)(A.attributesProcessors);
            else this.attributesProcessor = (0, fW2.createNoopAttributesProcessor)();
            this.name = A.name, this.description = A.description, this.aggregation = (0, hW2.toAggregation)(A.aggregation ?? {
                type: hW2.AggregationType.DEFAULT
            }), this.instrumentSelector = new _V5.InstrumentSelector({
                name: A.instrumentName,
                type: A.instrumentType,
                unit: A.instrumentUnit
            }), this.meterSelector = new jV5.MeterSelector({
                name: A.meterName,
                version: A.meterVersion,
                schemaUrl: A.meterSchemaUrl
            }), this.aggregationCardinalityLimit = A.aggregationCardinalityLimit
        }
    }
    uW2.View = gW2
});
