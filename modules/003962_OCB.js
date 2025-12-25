function OCB(A, Q, B, G) {
    let Z = A.id ?? `cell-${Q}`,
        Y = {
            cellType: A.cell_type,
            source: Array.isArray(A.source) ? A.source.join("") : A.source,
            execution_count: A.cell_type === "code" ? A.execution_count || void 0 : void 0,
            cell_id: Z
        };
    if (A.cell_type === "code") Y.language = B;
    if (A.cell_type === "code" && A.outputs?.length) {
        let J = A.outputs.map(o63);
        if (!G && JSON.stringify(J).length > 1e4) Y.outputs = [{
            output_type: "stream",
            text: `Outputs are too large to include. Use ${O4} with: cat <notebook_path> | jq '.cells[${Q}].outputs'`
        }];
        else Y.outputs = J
    }
    return Y
}

