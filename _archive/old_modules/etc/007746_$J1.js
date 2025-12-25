async function $J1() {
    if (!await T0A()) throw n("tengu_teleport_error_git_not_clean", {}), new DV("Git working directory is not clean. Please commit or stash your changes before using --teleport.", V1.red(`Error: Git working directory is not clean. Please commit or stash your changes before using --teleport.
`))
}
