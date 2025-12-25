function TP2({
    cell_id: A,
    new_source: Q,
    error: B
}) {
    if (B) return VJ.createElement(k0, null, VJ.createElement(C, {
        color: "error"
    }, B));
    return VJ.createElement(k0, null, VJ.createElement(T, {
        flexDirection: "column"
    }, VJ.createElement(C, null, "Updated cell ", VJ.createElement(C, {
        bold: !0
    }, A), ":"), VJ.createElement(T, {
        marginLeft: 2
    }, VJ.createElement(gw, {
        code: Q,
        filePath: "notebook.py"
    }))))
}
