function fV9(A, Q) {
    let B = b1(),
        G = A.toLowerCase(),
        Z = B.githubRepoPaths?.[G] ?? [],
        Y = Z.filter((X) => X !== Q);
    if (Y.length === Z.length) return;
    let J = {
        ...B.githubRepoPaths
    };
    if (Y.length === 0) delete J[G];
    else J[G] = Y;
    d0((X) => ({
        ...X,
        githubRepoPaths: J
    })), k(`Removed ${Q} from tracked paths for repo ${G}`)
}
