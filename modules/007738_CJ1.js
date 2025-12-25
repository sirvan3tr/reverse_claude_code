async function CJ1() {
    let {
        stdout: A
    } = await WQ("git", ["branch", "--show-current"]);
    return A.trim()
}

