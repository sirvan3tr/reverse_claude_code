async function wr5() {
    let A = t1();
    if (_c2 === A && hW1 !== null) return hW1;
    return hW1 = (await g6("git", ["rev-parse", "--git-dir"], {
        timeout: 2000,
        cwd: A
    })).code === 0, _c2 = A, hW1
}
