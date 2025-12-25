function RP2(A, {
    verbose: Q
}) {
    return VJ.createElement(NP2, {
        notebook_path: A.notebook_path,
        cell_id: A.cell_id,
        new_source: A.new_source,
        cell_type: A.cell_type,
        edit_mode: A.edit_mode,
        verbose: Q
    })
}

