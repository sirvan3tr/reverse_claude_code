var uJ0 = U((zI2) => {
    Object.defineProperty(zI2, "__esModule", {
        value: !0
    });
    zI2.MetricStorage = void 0;
    var SK5 = RSA();
    class EI2 {
        _instrumentDescriptor;
        constructor(A) {
            this._instrumentDescriptor = A
        }
        getInstrumentDescriptor() {
            return this._instrumentDescriptor
        }
        updateDescription(A) {
            this._instrumentDescriptor = (0, SK5.createInstrumentDescriptor)(this._instrumentDescriptor.name, this._instrumentDescriptor.type, {
                description: A,
                valueType: this._instrumentDescriptor.valueType,
                unit: this._instrumentDescriptor.unit,
                advice: this._instrumentDescriptor.advice
            })
        }
    }
    zI2.MetricStorage = EI2
});
