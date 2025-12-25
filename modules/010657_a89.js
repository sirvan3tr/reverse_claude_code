function a89(A = [], Q) {
    let B = A.filter((G) => G.name !== "ide");
    if (!B.length) return [];
    return [{
        label: "MCP servers",
        value: i4A.createElement(T, {
            flexDirection: "row",
            flexWrap: "wrap",
            columnGap: 1,
            flexShrink: 99
        }, B.map((G, Z) => {
            let Y = "";
            if (G.type === "connected") Y = sQ("success", Q)(G1.tick);
            else if (G.type === "pending") Y = sQ("inactive", Q)(G1.radioOff);
            else if (G.type === "needs-auth") Y = sQ("warning", Q)(G1.triangleUpOutline);
            else if (G.type === "failed") Y = sQ("error", Q)(G1.cross);
            else Y = sQ("error", Q)(G1.cross);
            let J = Z < B.length - 1 ? "," : "";
            return i4A.createElement(C, {
                key: Z
            }, G.name, " ", Y, J)
        }))
    }]
}

