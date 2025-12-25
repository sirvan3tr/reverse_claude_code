function _V9() {
    let A = process.listeners("warning");
    if (gD1 && A.includes(gD1)) return;
    if (!rI7()) process.removeAllListeners("warning");
    gD1 = (B) => {
        try {
            let G = `${B.name}: ${B.message.slice(0,50)}`,
                Z = RV9.get(G) || 0;
            RV9.set(G, Z + 1);
            let Y = tI7(B);
            if (n("tengu_node_warning", {
                    is_internal: Y ? 1 : 0,
                    occurrence_count: Z + 1,
                    classname: B.name,
                    ...!1
                }), process.env.CLAUDE_DEBUG === "true") k(`${Y?"[Internal Warning]":"[Warning]"} ${B.toString()}`, {
                level: "warn"
            })
        } catch {}
    }, process.on("warning", gD1)
}
