var tm1 = U((GAB) => {
    Object.defineProperty(GAB, "__esModule", {
        value: !0
    });
    GAB.baggageEntryMetadataFromString = GAB.createBaggage = void 0;
    var JS8 = M1A(),
        XS8 = eeQ(),
        IS8 = BAB(),
        WS8 = JS8.DiagAPI.instance();

    function KS8(A = {}) {
        return new XS8.BaggageImpl(new Map(Object.entries(A)))
    }
    GAB.createBaggage = KS8;

    function VS8(A) {
        if (typeof A !== "string") WS8.error(`Cannot create baggage metadata from unknown type: ${typeof A}`), A = "";
        return {
            __TYPE__: IS8.baggageEntryMetadataSymbol,
            toString() {
                return A
            }
        }
    }
    GAB.baggageEntryMetadataFromString = VS8
});
