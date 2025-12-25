var ed1 = U((e0B) => {
    Object.defineProperty(e0B, "__esModule", {
        value: !0
    });
    e0B.parseKeyPairsIntoRecord = e0B.parsePairKeyValue = e0B.getKeyPairs = e0B.serializeKeyPairs = void 0;
    var vy8 = y9(),
        R1A = td1();

    function ky8(A) {
        return A.reduce((Q, B) => {
            let G = `${Q}${Q!==""?R1A.BAGGAGE_ITEMS_SEPARATOR:""}${B}`;
            return G.length > R1A.BAGGAGE_MAX_TOTAL_LENGTH ? Q : G
        }, "")
    }
    e0B.serializeKeyPairs = ky8;

    function by8(A) {
        return A.getAllEntries().map(([Q, B]) => {
            let G = `${encodeURIComponent(Q)}=${encodeURIComponent(B.value)}`;
            if (B.metadata !== void 0) G += R1A.BAGGAGE_PROPERTIES_SEPARATOR + B.metadata.toString();
            return G
        })
    }
    e0B.getKeyPairs = by8;

    function t0B(A) {
        let Q = A.split(R1A.BAGGAGE_PROPERTIES_SEPARATOR);
        if (Q.length <= 0) return;
        let B = Q.shift();
        if (!B) return;
        let G = B.indexOf(R1A.BAGGAGE_KEY_PAIR_SEPARATOR);
        if (G <= 0) return;
        let Z = decodeURIComponent(B.substring(0, G).trim()),
            Y = decodeURIComponent(B.substring(G + 1).trim()),
            J;
        if (Q.length > 0) J = (0, vy8.baggageEntryMetadataFromString)(Q.join(R1A.BAGGAGE_PROPERTIES_SEPARATOR));
        return {
            key: Z,
            value: Y,
            metadata: J
        }
    }
    e0B.parsePairKeyValue = t0B;

    function fy8(A) {
        let Q = {};
        if (typeof A === "string" && A.length > 0) A.split(R1A.BAGGAGE_ITEMS_SEPARATOR).forEach((B) => {
            let G = t0B(B);
            if (G !== void 0 && G.value.length > 0) Q[G.key] = G.value
        });
        return Q
    }
    e0B.parseKeyPairsIntoRecord = fy8
});
