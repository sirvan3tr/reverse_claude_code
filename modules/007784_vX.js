async function vX(A, Q) {
    let B = Date.now();
    try {
        let G = await Q(),
            Z = Date.now() - B,
            Y = G.reduce((J, X) => {
                return J + JSON.stringify(X).length
            }, 0);
        if (Math.random() < 0.05) n("tengu_attachment_compute_duration", {
            label: A,
            duration_ms: Z,
            attachment_size_bytes: Y,
            attachment_count: G.length
        });
        return G
    } catch (G) {
        let Z = Date.now() - B;
        if (Math.random() < 0.05) n("tengu_attachment_compute_duration", {
            label: A,
            duration_ms: Z,
            error: !0
        });
        return t(G), OO(`Attachment error in ${A}`, G), []
    }
}

