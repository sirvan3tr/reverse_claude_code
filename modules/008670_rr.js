var rr = O(() => {
    e2();
    Md = W0(() => {
        if (process.env.VISUAL?.trim()) return process.env.VISUAL.trim();
        if (process.env.EDITOR?.trim()) return process.env.EDITOR.trim();
        if (process.platform === "win32") return "start /wait notepad";
        return ["code", "vi", "nano"].find((Q) => Da5(Q))
    })
});
