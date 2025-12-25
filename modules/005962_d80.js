var d80 = U((OrB) => {
    Object.defineProperty(OrB, "__esModule", {
        value: !0
    });
    OrB.getRules = OrB.isJSONType = void 0;
    var Nc3 = ["string", "number", "integer", "boolean", "null", "object", "array"],
        Lc3 = new Set(Nc3);

    function Oc3(A) {
        return typeof A == "string" && Lc3.has(A)
    }
    OrB.isJSONType = Oc3;

    function Mc3() {
        let A = {
            number: {
                type: "number",
                rules: []
            },
            string: {
                type: "string",
                rules: []
            },
            array: {
                type: "array",
                rules: []
            },
            object: {
                type: "object",
                rules: []
            }
        };
        return {
            types: {
                ...A,
                integer: !0,
                boolean: !0,
                null: !0
            },
            rules: [{
                rules: []
            }, A.number, A.string, A.array, A.object],
            post: {
                rules: []
            },
            all: {},
            keywords: {}
        }
    }
    OrB.getRules = Mc3
});
