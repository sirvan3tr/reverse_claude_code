function uj2(A) {
    let Q = {
            toolRequests: new Map,
            toolResults: new Map,
            humanMessages: 0,
            assistantMessages: 0,
            localCommandOutputs: 0,
            other: 0,
            attachments: new Map,
            duplicateFileReads: new Map,
            total: 0
        },
        B = new Map,
        G = new Map,
        Z = new Map;
    return A.forEach((J) => {
        if (J.type === "attachment") {
            let X = J.attachment.type || "unknown";
            Q.attachments.set(X, (Q.attachments.get(X) || 0) + 1)
        }
    }), GJ(A).forEach((J) => {
        let {
            content: X
        } = J.message;
        if (typeof X === "string") {
            let I = iG(X);
            if (Q.total += I, J.type === "user" && X.includes("local-command-stdout")) Q.localCommandOutputs += I;
            else Q[J.type === "user" ? "humanMessages" : "assistantMessages"] += I
        } else X.forEach((I) => Qy5(I, J, Q, B, G, Z))
    }), Z.forEach((J, X) => {
        if (J.count > 1) {
            let W = Math.floor(J.totalTokens / J.count) * (J.count - 1);
            Q.duplicateFileReads.set(X, {
                count: J.count,
                tokens: W
            })
        }
    }), Q
}

