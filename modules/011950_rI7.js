function rI7() {
    let A = process.argv[1] || "",
        Q = process.execPath || process.argv[0] || "";
    if (kQ() === "windows") A = A.split(MV9.sep).join(OV9.sep), Q = Q.split(MV9.sep).join(OV9.sep);
    let B = [A, Q],
        G = ["/build-ant/", "/build-external/", "/build-external-native/", "/build-ant-native/"];
    return B.some((Z) => G.some((Y) => Z.includes(Y)))
}

