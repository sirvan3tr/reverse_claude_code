as.command("servers").description("List all connected MCP servers").option("--json", "Output in JSON format").action(async (A) => {
    let Q = await RfA("servers", async () => {
        return mz() ? await z6A(sM0, {
            command: "servers"
        }) : SD1(ns().clients)
    }, (G) => ({
        server_count: G.length
    }));
    if (!Q.success) process.exit(1);
    let B = Q.data;
    if (A.json) console.log(JSON.stringify(B));
    else B.forEach((G) => {
        let Z = G.type === "connected" ? V1.green("connected") : G.type === "failed" ? V1.red("failed") : V1.yellow(G.type),
            Y = "";
        if (G.type === "connected") {
            let J = [];
            if (G.hasTools) J.push("tools");
            if (G.hasResources) J.push("resources");
            if (G.hasPrompts) J.push("prompts");
            if (J.length > 0) Y = ` (${J.join(", ")})`
        }
        console.log(`${G.name} - ${Z}${Y}`)
    })
});
