function R77({
    onDone: A,
    onResume: Q
}) {
    let [B, G] = I8.useState([]), [Z, Y] = I8.useState([]), [J, X] = I8.useState(!0), [I, W] = I8.useState(!1), [K, V] = I8.useState(!1), {
        rows: H
    } = KB(), D = I8.useCallback(async (L, N) => {
        X(!0);
        try {
            let M = L ? await TTA() : await ya(N);
            if (M.length === 0) {
                A("No conversations found to resume");
                return
            }
            G(M)
        } catch (M) {
            A("Failed to load conversations")
        } finally {
            X(!1)
        }
    }, [A]);
    I8.useEffect(() => {
        async function L() {
            let N = await Bn(nQ());
            Y(N), D(!1, N)
        }
        L()
    }, [D]);
    let F = I8.useCallback(() => {
        let L = !K;
        V(L), D(L, Z)
    }, [K, D, Z]);
    async function E(L) {
        let N = J$(rJ(L));
        if (!N) {
            A("Failed to resume conversation");
            return
        }
        let M = RR(L) ? await HP(L) : L,
            R = vH1(M, K, Z);
        if (R.isCrossProject) {
            if (R.isSameRepoWorktree) {
                W(!0), Q(N, M, "slash_command_picker");
                return
            }
            await _s(R.command);
            let j = ["", "This conversation is from a different directory.", "", "To resume, run:", `  ${R.command}`, "", "(Command copied to clipboard)", ""].join(`
`);
            A(j, {
                display: "user"
            });
            return
        }
        W(!0), Q(N, M, "slash_command_picker")
    }

    function z() {
        A("Resume cancelled", {
            display: "system"
        })
    }
    let $ = B.filter((L) => !L.isSidechain);
    if (J) return I8.createElement(T, null, I8.createElement(b9, null), I8.createElement(C, null, " Loading conversations…"));
    if (I) return I8.createElement(T, null, I8.createElement(b9, null), I8.createElement(C, null, " Resuming conversation…"));
    return I8.createElement(ubA, {
        logs: $,
        maxHeight: H - 2,
        onCancel: z,
        onSelect: E,
        onLogsChanged: () => D(K, Z),
        showAllProjects: K,
        onToggleAllProjects: F,
        onAgenticSearch: dbA
    })
}
