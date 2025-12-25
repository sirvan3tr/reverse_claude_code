var RSA = U((AI2) => {
    Object.defineProperty(AI2, "__esModule", {
        value: !0
    });
    AI2.isValidName = AI2.isDescriptorCompatibleWith = AI2.createInstrumentDescriptorWithView = AI2.createInstrumentDescriptor = void 0;
    var tX2 = y9(),
        HK5 = fP();

    function DK5(A, Q, B) {
        if (!eX2(A)) tX2.diag.warn(`Invalid metric name: "${A}". The metric name should be a ASCII string with a length no greater than 255 characters.`);
        return {
            name: A,
            type: Q,
            description: B?.description ?? "",
            unit: B?.unit ?? "",
            valueType: B?.valueType ?? tX2.ValueType.DOUBLE,
            advice: B?.advice ?? {}
        }
    }
    AI2.createInstrumentDescriptor = DK5;

    function FK5(A, Q) {
        return {
            name: A.name ?? Q.name,
            description: A.description ?? Q.description,
            type: Q.type,
            unit: Q.unit,
            valueType: Q.valueType,
            advice: Q.advice
        }
    }
    AI2.createInstrumentDescriptorWithView = FK5;

    function EK5(A, Q) {
        return (0, HK5.equalsCaseInsensitive)(A.name, Q.name) && A.unit === Q.unit && A.type === Q.type && A.valueType === Q.valueType
    }
    AI2.isDescriptorCompatibleWith = EK5;
    var zK5 = /^[a-z][a-z0-9_.\-/]{0,254}$/i;

    function eX2(A) {
        return A.match(zK5) != null
    }
    AI2.isValidName = eX2
});
