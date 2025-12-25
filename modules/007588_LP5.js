function LP5(A) {
    try {
        let Q = kY1();
        dR(Q, JSON.stringify(A, null, 2), {
            encoding: "utf-8",
            mode: 384
        }), k(`Remote settings: Saved to ${Q}`)
    } catch (Q) {
        k(`Remote settings: Failed to save - ${Q instanceof Error?Q.message:"unknown error"}`)
    }
}

