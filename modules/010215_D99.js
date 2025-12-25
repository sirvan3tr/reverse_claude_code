function D99() {
    let {
        addNotification: A
    } = l8();
    H99.useEffect(() => {
        let B = b1().sonnet45MigrationTimestamp;
        if (B) {
            if (Date.now() - B < 3000) A({
                key: "sonnet-4.5-update",
                text: "Model updated to Sonnet 4.5",
                color: "suggestion",
                priority: "high",
                timeoutMs: 3000
            })
        }
    }, [A])
}
