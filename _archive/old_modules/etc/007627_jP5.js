function jP5({
    task: A,
    ownerColor: Q,
    openBlockers: B
}) {
    let G = A.status === "resolved",
        Z = G ? G1.checkboxOn : G1.checkboxOff;
    return OZ.createElement(T, null, OZ.createElement(C, {
        dimColor: G
    }, Z, " "), OZ.createElement(C, {
        dimColor: !0
    }, "#", A.id, " "), OZ.createElement(C, {
        bold: !!A.owner && !G,
        strikethrough: G,
        dimColor: G || B.length > 0
    }, A.subject), A.owner && OZ.createElement(C, null, " (", Q ? OZ.createElement(C, {
        color: Q
    }, A.owner) : A.owner, ")"), B.length > 0 && OZ.createElement(C, {
        dimColor: !0
    }, " ", G1.pointerSmall, " blocked by", " ", [...B].sort((Y, J) => parseInt(Y, 10) - parseInt(J, 10)).map((Y) => `#${Y}`).join(", ")))
}
