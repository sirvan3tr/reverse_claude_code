var bG1 = U((PV2) => {
    Object.defineProperty(PV2, "__esModule", {
        value: !0
    });
    PV2.toAnyValue = PV2.toKeyValue = PV2.toAttributes = PV2.createInstrumentationScope = PV2.createResource = void 0;

    function dH5(A) {
        let Q = {
                attributes: TV2(A.attributes),
                droppedAttributesCount: 0
            },
            B = A.schemaUrl;
        if (B && B !== "") Q.schemaUrl = B;
        return Q
    }
    PV2.createResource = dH5;

    function pH5(A) {
        return {
            name: A.name,
            version: A.version
        }
    }
    PV2.createInstrumentationScope = pH5;

    function TV2(A) {
        return Object.keys(A).map((Q) => NX0(Q, A[Q]))
    }
    PV2.toAttributes = TV2;

    function NX0(A, Q) {
        return {
            key: A,
            value: LX0(Q)
        }
    }
    PV2.toKeyValue = NX0;

    function LX0(A) {
        let Q = typeof A;
        if (Q === "string") return {
            stringValue: A
        };
        if (Q === "number") {
            if (!Number.isInteger(A)) return {
                doubleValue: A
            };
            return {
                intValue: A
            }
        }
        if (Q === "boolean") return {
            boolValue: A
        };
        if (A instanceof Uint8Array) return {
            bytesValue: A
        };
        if (Array.isArray(A)) return {
            arrayValue: {
                values: A.map(LX0)
            }
        };
        if (Q === "object" && A != null) return {
            kvlistValue: {
                values: Object.entries(A).map(([B, G]) => NX0(B, G))
            }
        };
        return {}
    }
    PV2.toAnyValue = LX0
});
