function LW7({
    command: A
}) {
    return XG.default.useEffect(() => {
        let Q = setTimeout(() => {
            process.exit(0)
        }, 100);
        return () => clearTimeout(Q)
    }, []), XG.default.createElement(T, {
        flexDirection: "column",
        gap: 1
    }, XG.default.createElement(C, null, "This conversation is from a different directory."), XG.default.createElement(T, {
        flexDirection: "column"
    }, XG.default.createElement(C, null, "To resume, run:"), XG.default.createElement(C, null, " ", A)), XG.default.createElement(C, {
        dimColor: !0
    }, "(Command copied to clipboard)"))
}
