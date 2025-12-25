function MP2({
    notebook_path: A,
    cell_id: Q,
    new_source: B,
    cell_type: G,
    edit_mode: Z
}, {
    verbose: Y
}) {
    if (!A || !B || !G) return null;
    if (Y) return `${A}@${Q}, content: ${B.slice(0,30)}…, cell_type: ${G}, edit_mode: ${Z??"replace"}`;
    return `${r3(A)}@${Q}`
}

