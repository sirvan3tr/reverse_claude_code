function Gs2(A) {
    let Q = A.map((G) => {
            return {
                text: G
            }
        }),
        B = "Check the Claude Code changelog for updates";
    return {
        title: "What's new",
        lines: Q,
        footer: Q.length > 0 ? "/release-notes for more" : void 0,
        emptyMessage: "Check the Claude Code changelog for updates"
    }
}

