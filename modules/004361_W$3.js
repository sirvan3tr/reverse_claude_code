function W$3(A) {
    return new Promise((Q, B) => {
        let G = [];
        A.on("data", (Z) => {
            if (Buffer.isBuffer(Z)) G.push(Z);
            else G.push(Buffer.from(Z))
        }), A.on("end", () => {
            Q(Buffer.concat(G).toString("utf8"))
        }), A.on("error", (Z) => {
            if (Z && (Z === null || Z === void 0 ? void 0 : Z.name) === "AbortError") B(Z);
            else B(new Gw(`Error reading response as text: ${Z.message}`, {
                code: Gw.PARSE_ERROR
            }))
        })
    })
}

