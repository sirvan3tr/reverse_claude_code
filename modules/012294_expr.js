as.command("tools").description("List all available tools").argument("[server]", "Filter by server name").option("--json", "Output in JSON format").action(async (A, Q) => {
    let B = {
            server: A
        },
        G = await RfA("tools", async () => {
            return mz() ? await z6A(tM0, {
                command: "tools",
                params: B
            }) : xD1(ns().tools, B)
        }, (Y) => ({
            tool_count: Y.length,
            filtered: !!A
        }));
    if (!G.success) process.exit(1);
    let Z = G.data;
    if (Q.json) console.log(JSON.stringify(Z));
    else if (A) Z.forEach((Y) => console.log(Y.name));
    else Z.forEach((Y) => console.log(`${Y.server}/${Y.name}`))
});
