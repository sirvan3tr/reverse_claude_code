async function vx5(A, Q) {
    if (!A?.filePath || A.text) return [];
    let B = await Q.getAppState();
    if (DHA(A.filePath, B.toolPermissionContext)) return [];
    return [...bj2(A.filePath, Q, B), {
        type: "opened_file_in_ide",
        filename: A.filePath
    }]
}
