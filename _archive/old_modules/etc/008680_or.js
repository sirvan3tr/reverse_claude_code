async function or(A) {
    let Q = Md();
    if (!Q) throw Error("No editor available");
    Kd2(`${Q} "${A}"`, {
        stdio: "inherit"
    })
}
