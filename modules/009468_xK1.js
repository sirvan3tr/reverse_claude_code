function xK1(A) {
    let Q = A.map((B) => {
        let G = I1A(B.modified);
        return {
            text: (B.summary && B.summary !== "No prompt" ? B.summary : B.firstPrompt) || "",
            timestamp: G
        }
    });
    return {
        title: "Recent activity",
        lines: Q,
        footer: Q.length > 0 ? "/resume for more" : void 0,
        emptyMessage: "No recent activity"
    }
}

