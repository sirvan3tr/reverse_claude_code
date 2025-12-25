function T27({
    task: A
}) {
    let Q = A.status === "resolved",
        B = A.blockedBy.length > 0,
        G = Q ? G1.tick : G1.squareSmallFilled;
    return ZY.createElement(T, null, ZY.createElement(C, {
        color: Q ? "success" : B ? "warning" : void 0
    }, G, " "), ZY.createElement(C, {
        dimColor: !0
    }, "#", A.id, " "), ZY.createElement(C, {
        strikethrough: Q,
        dimColor: Q
    }, A.subject), A.owner && ZY.createElement(C, {
        dimColor: !0
    }, " (", A.owner, ")"), B && ZY.createElement(C, {
        color: "warning"
    }, " ", G1.warning, " blocked by", " ", A.blockedBy.map((Z) => `#${Z}`).join(", ")))
}
