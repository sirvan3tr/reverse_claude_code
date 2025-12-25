async function xO0(A, Q) {
    let G = (await W$(Q))?.plugins.find((Z) => Z.name === A);
    if (G && typeof G.source === "string") return `Local plugins cannot be updated remotely. To update, modify the source at: ${G.source}`;
    return null
}

