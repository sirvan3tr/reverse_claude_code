async function sF0(A, Q) {
    try {
        if (!Q || Q.type !== "connected") throw Error("IDE client not available");
        await Gm("close_tab", {
            tab_name: A
        }, Q)
    } catch (B) {
        t(B)
    }
}

