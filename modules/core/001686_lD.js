function lD() {
    if (jA().existsSync(Qq1(vQ(), ".config.json"))) return Qq1(vQ(), ".config.json");
    let A = `.claude${zBQ()}.json`;
    return Qq1(process.env.CLAUDE_CONFIG_DIR || MB4(), A)
}
