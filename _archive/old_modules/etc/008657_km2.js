var km2 = U((lnZ, vm2) => {
    var ym2 = xm2(),
        RC0 = A4A().toHash;
    vm2.exports = function() {
        var Q = [{
                type: "number",
                rules: [{
                    maximum: ["exclusiveMaximum"]
                }, {
                    minimum: ["exclusiveMinimum"]
                }, "multipleOf", "format"]
            }, {
                type: "string",
                rules: ["maxLength", "minLength", "pattern", "format"]
            }, {
                type: "array",
                rules: ["maxItems", "minItems", "items", "contains", "uniqueItems"]
            }, {
                type: "object",
                rules: ["maxProperties", "minProperties", "required", "dependencies", "propertyNames", {
                    properties: ["additionalProperties", "patternProperties"]
                }]
            }, {
                rules: ["$ref", "const", "enum", "not", "anyOf", "oneOf", "allOf", "if"]
            }],
            B = ["type", "$comment"],
            G = ["$schema", "$id", "id", "$data", "$async", "title", "description", "default", "definitions", "examples", "readOnly", "writeOnly", "contentMediaType", "contentEncoding", "additionalItems", "then", "else"],
            Z = ["number", "integer", "string", "array", "object", "boolean", "null"];
        return Q.all = RC0(B), Q.types = RC0(Z), Q.forEach(function(Y) {
            if (Y.rules = Y.rules.map(function(J) {
                    var X;
                    if (typeof J == "object") {
                        var I = Object.keys(J)[0];
                        X = J[I], J = I, X.forEach(function(K) {
                            B.push(K), Q.all[K] = !0
                        })
                    }
                    B.push(J);
                    var W = Q.all[J] = {
                        keyword: J,
                        code: ym2[J],
                        implements: X
                    };
                    return W
                }), Q.all.$comment = {
                    keyword: "$comment",
                    code: ym2.$comment
                }, Y.type) Q.types[Y.type] = Y
        }), Q.keywords = RC0(B.concat(G)), Q.custom = {}, Q
    }
});
