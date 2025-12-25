var q91, EQ0, gP3 = (A) => {
        let Q = typeof A;
        switch (Q) {
            case "undefined":
                return "undefined";
            case "string":
                return "string";
            case "number":
                return Number.isNaN(A) ? "nan" : "number";
            case "boolean":
                return "boolean";
            case "function":
                return "function";
            case "bigint":
                return "bigint";
            case "symbol":
                return "symbol";
            case "object":
                if (Array.isArray(A)) return "array";
                if (A === null) return "null";
                if (A.then && typeof A.then === "function" && A.catch && typeof A.catch === "function") return "promise";
                if (typeof Map < "u" && A instanceof Map) return "map";
                if (typeof Set < "u" && A instanceof Set) return "set";
                if (typeof Date < "u" && A instanceof Date) return "date";
                if (typeof File < "u" && A instanceof File) return "file";
                return "object";
            default:
                throw Error(`Unknown data type: ${Q}`)
        }
    },
    L_A, zQ0, $Q0, UQ0;
