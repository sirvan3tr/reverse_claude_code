function oI7(A) {
    let Q;
    if (process.env.RIPGREP_NODE_PATH) Q = LA(process.env.RIPGREP_NODE_PATH).ripgrepMain;
    else {
        let B = aI7(nI7(iI7(import.meta.url)), "ripgrep.node");
        Q = lI7(import.meta.url)(B).ripgrepMain
    }
    return Q(["--no-config", ...A])
}
