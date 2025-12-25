var c60 = U((alB) => {
    Object.defineProperty(alB, "__esModule", {
        value: !0
    });
    alB.getRules = alB.isJSONType = void 0;
    var qb3 = ["string", "number", "integer", "boolean", "null", "object", "array"],
        Nb3 = new Set(qb3);

    function Lb3(A) {
        return typeof A == "string" && Nb3.has(A)
    }
    alB.isJSONType = Lb3;

    function Ob3() {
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
    alB.getRules = Ob3
});
