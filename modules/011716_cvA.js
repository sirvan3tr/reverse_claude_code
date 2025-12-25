function cvA() {
    let A = WK9(),
        Q = ["/build-ant/", "/build-external/", "/build-external-native/", "/build-ant-native/"];
    return A.some((B) => Q.some((G) => B.includes(G)))
}
