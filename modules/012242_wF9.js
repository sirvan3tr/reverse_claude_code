async function wF9(A, Q) {
    try {
        let B = await Nm(A, Q);
        if (B.type === "connected") return "✓ Connected";
        else if (B.type === "needs-auth") return "⚠ Needs authentication";
        else return "✗ Failed to connect"
    } catch (B) {
        return "✗ Connection error"
    }
}

