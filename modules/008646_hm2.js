var hm2 = U((inZ, fm2) => {
    var bm2 = ["multipleOf", "maximum", "exclusiveMaximum", "minimum", "exclusiveMinimum", "maxLength", "minLength", "pattern", "additionalItems", "maxItems", "minItems", "uniqueItems", "maxProperties", "minProperties", "required", "additionalProperties", "enum", "format", "const"];
    fm2.exports = function(A, Q) {
        for (var B = 0; B < Q.length; B++) {
            A = JSON.parse(JSON.stringify(A));
            var G = Q[B].split("/"),
                Z = A,
                Y;
            for (Y = 1; Y < G.length; Y++) Z = Z[G[Y]];
            for (Y = 0; Y < bm2.length; Y++) {
                var J = bm2[Y],
                    X = Z[J];
                if (X) Z[J] = {
                    anyOf: [X, {
                        $ref: "https://raw.githubusercontent.com/ajv-validator/ajv/master/lib/refs/data.json#"
                    }]
                }
            }
        }
        return A
    }
});
