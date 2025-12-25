async function Ej2() {
    let A = [],
        [Q, B, G, Z] = await Promise.all([EJ1(), Kj2(), Vj2(), WP()]);
    if (Q) A.push({
        type: "not_logged_in"
    });
    if (!B) A.push({
        type: "no_remote_environment"
    });
    if (!G) A.push({
        type: "not_in_git_repo"
    });
    if (Z) {
        let [Y, J] = Z.split("/");
        if (Y && J) {
            if (!await Hj2(Y, J)) A.push({
                type: "github_app_not_installed"
            })
        }
    }
    return A
}
