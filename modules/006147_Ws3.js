async function Ws3(A) {
    let {
        stdout: Q
    } = await WQ(A, ["--list-extensions", "--show-versions"], {
        env: A50()
    }), B = Q?.split(`
`) || [];
    for (let G of B) {
        let [Z, Y] = G.split("@");
        if (Z === "anthropic.claude-code" && Y) return Y
    }
    return null
}

