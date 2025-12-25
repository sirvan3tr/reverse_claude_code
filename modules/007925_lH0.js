function lH0(A, Q, B) {
    let G = B ?? Q.dateStrategy;
    if (Array.isArray(G)) return {
        anyOf: G.map((Z, Y) => lH0(A, Q, Z))
    };
    switch (G) {
        case "string":
        case "format:date-time":
            return {
                type: "string", format: "date-time"
            };
        case "format:date":
            return {
                type: "string", format: "date"
            };
        case "integer":
            return ky5(A, Q)
    }
}
