var MLA = O(() => {
    (function(A) {
        A.assertEqual = (Z) => {};

        function Q(Z) {}
        A.assertIs = Q;

        function B(Z) {
            throw Error()
        }
        A.assertNever = B, A.arrayToEnum = (Z) => {
            let Y = {};
            for (let J of Z) Y[J] = J;
            return Y
        }, A.getValidEnumValues = (Z) => {
            let Y = A.objectKeys(Z).filter((X) => typeof Z[Z[X]] !== "number"),
                J = {};
            for (let X of Y) J[X] = Z[X];
            return A.objectValues(J)
        }, A.objectValues = (Z) => {
            return A.objectKeys(Z).map(function(Y) {
                return Z[Y]
            })
        }, A.objectKeys = typeof Object.keys === "function" ? (Z) => Object.keys(Z) : (Z) => {
            let Y = [];
            for (let J in Z)
                if (Object.prototype.hasOwnProperty.call(Z, J)) Y.push(J);
            return Y
        }, A.find = (Z, Y) => {
            for (let J of Z)
                if (Y(J)) return J;
            return
        }, A.isInteger = typeof Number.isInteger === "function" ? (Z) => Number.isInteger(Z) : (Z) => typeof Z === "number" && Number.isFinite(Z) && Math.floor(Z) === Z;

        function G(Z, Y = " | ") {
            return Z.map((J) => typeof J === "string" ? `'${J}'` : J).join(Y)
        }
        A.joinValues = G, A.jsonStringifyReplacer = (Z, Y) => {
            if (typeof Y === "bigint") return Y.toString();
            return Y
        }
    })(i3 || (i3 = {}));
    (function(A) {
        A.mergeShapes = (Q, B) => {
            return {
                ...Q,
                ...B
            }
        }
    })(Kn1 || (Kn1 = {}));
    kB = i3.arrayToEnum(["string", "nan", "number", "integer", "float", "boolean", "date", "bigint", "symbol", "function", "undefined", "null", "array", "object", "unknown", "promise", "void", "never", "map", "set"])
});
