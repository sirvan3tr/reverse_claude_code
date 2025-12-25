var gN, nzB = async (A) => {
    let {
        code: Q
    } = await g6("git", ["rev-parse", "--is-inside-work-tree"], {
        preserveOutputOnError: !1,
        cwd: A
    });
    return Q === 0
}, O63 = async () => {
    let {
        stdout: A
    } = await WQ("git", ["rev-parse", "HEAD"]);
    return A.trim()
}, dg = async () => {
    let {
        stdout: A
    } = await WQ("git", ["rev-parse", "--abbrev-ref", "HEAD"], {
        preserveOutputOnError: !1
    });
    return A.trim()
}, dn1 = async () => {
    let {
        stdout: A,
        code: Q
    } = await WQ("git", ["symbolic-ref", "refs/remotes/origin/HEAD"], {
        preserveOutputOnError: !1
    });
    if (Q === 0) {
        let Z = A.trim().match(/refs\/remotes\/origin\/(.+)/);
        if (Z && Z[1]) return Z[1]
    }
    let {
        stdout: B,
        code: G
    } = await WQ("git", ["branch", "-r"], {
        preserveOutputOnError: !1
    });
    if (G === 0) {
        let Z = B.trim().split(`
`).map((Y) => Y.trim());
        for (let Y of ["main", "master"])
            if (Z.some((J) => J.includes(`origin/${Y}`))) return Y
    }
    return "main"
}, H11 = async () => {
    let {
        stdout: A,
        code: Q
    } = await WQ("git", ["remote", "get-url", "origin"], {
        preserveOutputOnError: !1
    });
    return Q === 0 ? A.trim() : null
}, ozB = async () => {
    let {
        code: A
    } = await WQ("git", ["rev-parse", "@{u}"], {
        preserveOutputOnError: !1
    });
    return A === 0
}, T0A = async () => {
    let {
        stdout: A
    } = await WQ("git", ["status", "--porcelain"], {
        preserveOutputOnError: !1
    });
    return A.trim().length === 0
}, rzB = async () => {
    let A = await ozB(),
        Q = await R63();
    if (!A) return {
        hasUpstream: !1,
        needsPush: !0,
        commitsAhead: 0,
        commitsAheadOfDefaultBranch: Q
    };
    let {
        stdout: B,
        code: G
    } = await WQ("git", ["rev-list", "--count", "@{u}..HEAD"], {
        preserveOutputOnError: !1
    });
    if (G !== 0) return {
        hasUpstream: !0,
        needsPush: !1,
        commitsAhead: 0,
        commitsAheadOfDefaultBranch: Q
    };
    let Z = parseInt(B.trim(), 10) || 0;
    return {
        hasUpstream: !0,
        needsPush: Z > 0,
        commitsAhead: Z,
        commitsAheadOfDefaultBranch: Q
    }
}, szB = async () => {
    let [A, Q] = await Promise.all([T0A(), rzB()]);
    return {
        hasUncommitted: !A,
        hasUnpushed: Q.needsPush,
        commitsAheadOfDefaultBranch: Q.commitsAheadOfDefaultBranch
    }
}, tzB = async (A, Q) => {
    if (!await T0A()) {
        Q?.("committing");
        let {
            code: I,
            stderr: W
        } = await WQ("git", ["add", "-A"], {
            preserveOutputOnError: !0
        });
        if (I !== 0) return {
            success: !1,
            error: `Failed to stage changes: ${W}`
        };
        let {
            code: K,
            stderr: V
        } = await WQ("git", ["commit", "-m", A], {
            preserveOutputOnError: !0
        });
        if (K !== 0) return {
            success: !1,
            error: `Failed to commit: ${V}`
        }
    }
    Q?.("pushing");
    let G = await rzB(),
        Z = await dg(),
        Y = G.hasUpstream ? ["push"] : ["push", "-u", "origin", Z],
        {
            code: J,
            stderr: X
        } = await WQ("git", Y, {
            preserveOutputOnError: !0
        });
    if (J !== 0) return {
        success: !1,
        error: `Failed to push: ${X}`
    };
    return {
        success: !0
    }
}, pn1 = async () => {
    let {
        stdout: A
    } = await WQ("git", ["status", "--porcelain"], {
        preserveOutputOnError: !1
    }), Q = [], B = [];
    return A.trim().split(`
`).filter((G) => G.length > 0).forEach((G) => {
        let Z = G.substring(0, 2),
            Y = G.substring(2).trim();
        if (Z === "??") B.push(Y);
        else if (Y) Q.push(Y)
    }), {
        tracked: Q,
        untracked: B
    }
}, sLA = async () => {
    try {
        let {
            stdout: A,
            code: Q
        } = await WQ("git", ["worktree", "list"], {
            preserveOutputOnError: !1
        });
        if (Q !== 0) return 0;
        return A.trim().split(`
`).length
    } catch (A) {
        return 0
    }
}, ezB = async (A) => {
    try {
        let Q = A || `Claude Code auto-stash - ${new Date().toISOString()}`,
            {
                untracked: B
            } = await pn1();
        if (B.length > 0) {
            let {
                code: Z
            } = await WQ("git", ["add", ...B], {
                preserveOutputOnError: !1
            });
            if (Z !== 0) return !1
        }
        let {
            code: G
        } = await WQ("git", ["stash", "push", "--message", Q], {
            preserveOutputOnError: !1
        });
        return G === 0
    } catch (Q) {
        return !1
    }
};
