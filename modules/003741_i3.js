var i3, Kn1, kB, qv = (A) => {
    switch (typeof A) {
        case "undefined":
            return kB.undefined;
        case "string":
            return kB.string;
        case "number":
            return Number.isNaN(A) ? kB.nan : kB.number;
        case "boolean":
            return kB.boolean;
        case "function":
            return kB.function;
        case "bigint":
            return kB.bigint;
        case "symbol":
            return kB.symbol;
        case "object":
            if (Array.isArray(A)) return kB.array;
            if (A === null) return kB.null;
            if (A.then && typeof A.then === "function" && A.catch && typeof A.catch === "function") return kB.promise;
            if (typeof Map < "u" && A instanceof Map) return kB.map;
            if (typeof Set < "u" && A instanceof Set) return kB.set;
            if (typeof Date < "u" && A instanceof Date) return kB.date;
            return kB.object;
        default:
            return kB.unknown
    }
};
