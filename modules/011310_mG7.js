function mG7({
    activeTab: A
}) {
    return fQ.createElement(T, {
        flexDirection: "row",
        gap: 1,
        marginBottom: 1
    }, ["discover", "installed", "marketplaces", "errors"].map((B) => fQ.createElement(C, {
        key: B,
        backgroundColor: B === A ? "suggestion" : void 0,
        color: B === A ? "inverseText" : void 0,
        bold: B === A
    }, " ", uG7[B], " ")), fQ.createElement(C, {
        dimColor: !0
    }, "(tab to cycle)"))
}

