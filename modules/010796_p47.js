function p47({
    onDone: A
}) {
    MN0.useState(() => {
        xV.cache.clear?.()
    });
    let {
        columns: Q
    } = KB(), B = async (I) => {
        try {
            if (I.includes(vQ())) {
                let D = vQ();
                if (!jA().existsSync(D)) jA().mkdirSync(D)
            }
            if (!jA().existsSync(I)) jA().writeFileSync(I, "", {
                encoding: "utf8",
                flush: !0
            });
            await or(I);
            let W = "default",
                K = "";
            if (process.env.VISUAL) W = "$VISUAL", K = process.env.VISUAL;
            else if (process.env.EDITOR) W = "$EDITOR", K = process.env.EDITOR;
            let V = W !== "default" ? `Using ${W}="${K}".` : "",
                H = V ? `> ${V} To change editor, set $EDITOR or $VISUAL environment variable.` : "> To use a different editor, set the $EDITOR or $VISUAL environment variable.";
            A(`Opened memory file at ${G59(I)}

${H}`, {
                display: "system"
            })
        } catch (W) {
            t(W instanceof Error ? W : Error(String(W))), A(`Error opening memory file: ${W}`)
        }
    }, G = () => {
        A("Cancelled memory editing", {
            display: "system"
        })
    }, Y = [].length, [J, X] = MN0.useState(!1);
    return x1((I, W) => {}), nL.createElement(T, {
        flexDirection: "column"
    }, nL.createElement(T, {
        marginTop: 1,
        marginBottom: 1
    }, nL.createElement(C, {
        dimColor: !0
    }, "Learn more: ", nL.createElement(X9, {
        url: "https://code.claude.com/docs/en/memory"
    }))), !1, !1, !1, !J && nL.createElement(Q59, {
        title: "Select memory to edit:",
        onSelect: B,
        onCancel: G
    }))
}
