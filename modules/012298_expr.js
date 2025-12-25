as.command("grep").description("Search tool names and descriptions using regex patterns").argument("<pattern>", "Regex pattern to search for").option("--json", "Output in JSON format").option("-i, --ignore-case", "Case insensitive search (default: true)", !0).action(async (A, Q) => {
    let B = await RfA("grep", async () => {
        try {
            new RegExp(A, Q.ignoreCase ? "i" : "")
        } catch (Y) {
            throw Error(`Invalid regex pattern: ${Y instanceof Error?Y.message:String(Y)}`)
        }
        let Z = {
            pattern: A,
            ignoreCase: Q.ignoreCase
        };
        return mz() ? await z6A(YV9, {
            command: "grep",
            params: Z
        }) : vD1(ns().tools, Z)
    }, (Z) => ({
        match_count: Z.length
    }));
    if (!B.success) process.exit(1);
    let G = B.data;
    if (Q.json) console.log(JSON.stringify(G));
    else if (G.length === 0) console.log(V1.yellow("No tools found matching pattern"));
    else G.forEach((Z) => {
        if (console.log(V1.bold(`${Z.server}/${Z.name}`)), Z.description) {
            let Y = Z.description.length > 100 ? Z.description.slice(0, 100) + "..." : Z.description;
            console.log(V1.dim(`  ${Y}`))
        }
        console.log()
    })
});
