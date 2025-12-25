function IW9(A, Q = {}) {
    let {
        fontFamily: B = "Menlo, Monaco, monospace",
        fontSize: G = 14,
        lineHeight: Z = 22,
        paddingX: Y = 24,
        paddingY: J = 24,
        backgroundColor: X = `rgb(${AM0.r}, ${AM0.g}, ${AM0.b})`,
        borderRadius: I = 8
    } = Q, W = YY7(A);
    while (W.length > 0 && W[W.length - 1].every((E) => E.text.trim() === "")) W.pop();
    let K = G * 0.6,
        V = Math.max(...W.map((E) => E.reduce((z, $) => z + $.text.length, 0))),
        H = Math.ceil(V * K + Y * 2),
        D = W.length * Z + J * 2,
        F = `<svg xmlns="http://www.w3.org/2000/svg" width="${H}" height="${D}" viewBox="0 0 ${H} ${D}">
`;
    F += `  <rect width="100%" height="100%" fill="${X}" rx="${I}" ry="${I}"/>
`, F += `  <style>
`, F += `    text { font-family: ${B}; font-size: ${G}px; white-space: pre; }
`, F += `    .b { font-weight: bold; }
`, F += `  </style>
`;
    for (let E = 0; E < W.length; E++) {
        let z = W[E],
            $ = J + (E + 1) * Z - (Z - G) / 2;
        F += `  <text x="${Y}" y="${$}" xml:space="preserve">`;
        for (let L of z) {
            if (!L.text) continue;
            let N = `rgb(${L.color.r}, ${L.color.g}, ${L.color.b})`,
                M = L.bold ? ' class="b"' : "";
            F += `<tspan fill="${N}"${M}>${XY7(L.text)}</tspan>`
        }
        F += `</text>
`
    }
    return F += "</svg>", F
}
