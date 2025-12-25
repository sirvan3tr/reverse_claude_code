as.command("resources").description("List MCP resources").argument("[server]", "Filter by server name").option("--json", "Output in JSON format").action(async (A, Q) => {
    let B = {
            server: A
        },
        G = await RfA("resources", async () => {
            if (mz()) return await z6A(JV9, {
                command: "resources",
                params: B
            });
            else {
                let Y = ns();
                return kD1(Y.resources, B, Y.normalizedNames)
            }
        }, (Y) => ({
            resource_count: Y.length,
            filtered: !!A
        }));
    if (!G.success) process.exit(1);
    let Z = G.data;
    if (Q.json) console.log(JSON.stringify(Z));
    else Z.forEach((Y) => {
        console.log(`${Y.server}/${Y.name||Y.uri}`)
    })
});
