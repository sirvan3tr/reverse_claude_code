function wS(A, Q) {
    let B = Q.find((G) => G.name === A || G.userFacingName() === A || G.aliases?.includes(A));
    if (!B) throw ReferenceError(`Command ${A} not found. Available commands: ${Q.map((G)=>{let Z=G.userFacingName();return G.aliases?`${Z} (aliases: ${G.aliases.join(", ")})`:Z}).sort((G,Z)=>G.localeCompare(Z)).join(", ")}`);
    return B
}
