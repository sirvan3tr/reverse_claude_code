function o29() {
    let {
        addNotification: A
    } = l8(), [Q, B] = BbA.useState([]);
    BbA.useEffect(() => {
        return n29((Z) => {
            k(`Plugin autoupdate notification: ${Z.length} plugin(s) updated`), B(Z)
        })
    }, []), BbA.useEffect(() => {
        if (Q.length === 0) return;
        let G = Q.map((Y) => {
                let J = Y.indexOf("@");
                return J > 0 ? Y.substring(0, J) : Y
            }),
            Z = G.length <= 2 ? G.join(" and ") : `${G.length} plugins`;
        A({
            key: "plugin-autoupdate-restart",
            jsx: db.createElement(db.Fragment, null, db.createElement(C, {
                color: "success"
            }, G.length === 1 ? "Plugin" : "Plugins", " updated:", " ", Z), db.createElement(C, {
                dimColor: !0
            }, " · Restart to apply")),
            priority: "low",
            timeoutMs: 1e4
        }), k(`Showing plugin autoupdate notification for: ${G.join(", ")}`)
    }, [Q, A])
}
