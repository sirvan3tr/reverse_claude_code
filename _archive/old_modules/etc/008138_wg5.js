async function wg5(A, Q, B) {
    let G = await hy2(t1()),
        Z = gy2(A);
    if (!Z) return {
        slashCommandTokens: 0,
        commandInfo: {
            totalCommands: 0,
            includedCommands: 0
        }
    };
    return {
        slashCommandTokens: await _yA([Z], Q, B),
        commandInfo: {
            totalCommands: G.totalCommands,
            includedCommands: G.includedCommands
        }
    }
}
