var erB = U((h1Z, trB) => {
    var Ra = trB.exports = function(A, Q, B) {
        if (typeof Q == "function") B = Q, Q = {};
        B = Q.cb || B;
        var G = typeof B == "function" ? B : B.pre || function() {},
            Z = B.post || function() {};
        f61(Q, G, Z, A, "", A)
    };
    Ra.keywords = {
        additionalItems: !0,
        items: !0,
        contains: !0,
        additionalProperties: !0,
        propertyNames: !0,
        not: !0,
        if: !0,
        then: !0,
        else: !0
    };
    Ra.arrayKeywords = {
        items: !0,
        allOf: !0,
        anyOf: !0,
        oneOf: !0
    };
    Ra.propsKeywords = {
        $defs: !0,
        definitions: !0,
        properties: !0,
        patternProperties: !0,
        dependencies: !0
    };
    Ra.skipKeywords = {
        default: !0,
        enum: !0,
        const: !0,
        required: !0,
        maximum: !0,
        minimum: !0,
        exclusiveMaximum: !0,
        exclusiveMinimum: !0,
        multipleOf: !0,
        maxLength: !0,
        minLength: !0,
        pattern: !0,
        format: !0,
        maxItems: !0,
        minItems: !0,
        uniqueItems: !0,
        maxProperties: !0,
        minProperties: !0
    };

    function f61(A, Q, B, G, Z, Y, J, X, I, W) {
        if (G && typeof G == "object" && !Array.isArray(G)) {
            Q(G, Z, Y, J, X, I, W);
            for (var K in G) {
                var V = G[K];
                if (Array.isArray(V)) {
                    if (K in Ra.arrayKeywords)
                        for (var H = 0; H < V.length; H++) f61(A, Q, B, V[H], Z + "/" + K + "/" + H, Y, Z, K, G, H)
                } else if (K in Ra.propsKeywords) {
                    if (V && typeof V == "object")
                        for (var D in V) f61(A, Q, B, V[D], Z + "/" + K + "/" + yl3(D), Y, Z, K, G, D)
                } else if (K in Ra.keywords || A.allKeys && !(K in Ra.skipKeywords)) f61(A, Q, B, V, Z + "/" + K, Y, Z, K, G)
            }
            B(G, Z, Y, J, X, I, W)
        }
    }

    function yl3(A) {
        return A.replace(/~/g, "~0").replace(/\//g, "~1")
    }
});
