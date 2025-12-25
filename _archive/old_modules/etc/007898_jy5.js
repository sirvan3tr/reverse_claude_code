function jy5(A, Q, B, G) {
    let Z = gK(A),
        Y = LJ1("auto", Z ?? 0),
        J = [f0({
            content: l71(Q, !0),
            isCompactSummary: !0,
            isVisibleInTranscriptOnly: !0
        })],
        X = RH0(G);
    return {
        boundaryMarker: Y,
        summaryMessages: J,
        attachments: X ? [X] : [],
        hookResults: [],
        messagesToKeep: B,
        preCompactTokenCount: Z,
        postCompactTokenCount: yH0(J)
    }
}
