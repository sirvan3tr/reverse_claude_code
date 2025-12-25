function ue2() {
    let {
        addNotification: A
    } = l8();
    ge2.useEffect(() => {
        jb().then((Q) => {
            Q.forEach((B, G) => {
                let Z = "low";
                if (B.type === "error" || B.userActionRequired) Z = "high";
                else if (B.type === "path" || B.type === "alias") Z = "medium";
                A({
                    key: `install-message-${G}-${B.type}`,
                    text: B.message,
                    priority: Z,
                    color: B.type === "error" ? "error" : "warning"
                })
            })
        })
    }, [A])
}
