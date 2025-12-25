function NP2({
    notebook_path: A,
    cell_id: Q,
    new_source: B,
    cell_type: G,
    edit_mode: Z = "replace",
    verbose: Y
}) {
    let J = Z === "delete" ? "delete" : `${Z} cell in`;
    return dF.createElement(k0, null, dF.createElement(T, {
        flexDirection: "column"
    }, dF.createElement(T, {
        flexDirection: "row"
    }, dF.createElement(C, {
        color: "subtle"
    }, "User rejected ", J, " "), dF.createElement(C, {
        bold: !0,
        color: "subtle"
    }, Y ? A : ay5(t1(), A)), dF.createElement(C, {
        color: "subtle"
    }, " at cell ", Q)), Z !== "delete" && dF.createElement(T, {
        marginTop: 1,
        flexDirection: "column"
    }, dF.createElement(gw, {
        code: B,
        filePath: G === "markdown" ? "file.md" : "file.py",
        dim: !0
    }))))
}
