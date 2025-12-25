function mT2(A) {
    let Q = A.values,
        G = Object.keys(A.values).filter((Y) => {
            return typeof Q[Q[Y]] !== "number"
        }).map((Y) => Q[Y]),
        Z = Array.from(new Set(G.map((Y) => typeof Y)));
    return {
        type: Z.length === 1 ? Z[0] === "string" ? "string" : "number" : ["string", "number"],
        enum: G
    }
}

