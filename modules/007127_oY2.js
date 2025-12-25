function oY2(A, Q) {
    if (A.file_path !== Q.file_path) return !1;
    if (A.edits.length === Q.edits.length && A.edits.every((Z, Y) => {
            let J = Q.edits[Y];
            return J !== void 0 && Z.old_string === J.old_string && Z.new_string === J.new_string && Z.replace_all === J.replace_all
        })) return !0;
    let G = jA().existsSync(A.file_path) ? DJ0(A.file_path) : "";
    return xI5(A.edits, Q.edits, G)
}
