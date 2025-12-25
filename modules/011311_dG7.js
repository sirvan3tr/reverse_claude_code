function dG7({
    onComplete: A
}) {
    return n$.useEffect(() => {
        async function Q() {
            try {
                let B = await t3(),
                    G = Object.keys(B);
                if (G.length === 0) A("No marketplaces configured");
                else A(`Configured marketplaces:
${G.map((Z)=>`  • ${Z}`).join(`
`)}`)
            } catch (B) {
                A(`Error loading marketplaces: ${B instanceof Error?B.message:String(B)}`)
            }
        }
        Q()
    }, [A]), fQ.createElement(C, null, "Loading marketplaces...")
}

