function bI9({
    onDone: A
}) {
    let [Q, B] = ks.useState("loading"), [G, Z] = ks.useState([]), [Y, J] = ks.useState(null), [X, I] = ks.useState(null), [W, K] = ks.useState(null);
    ks.useEffect(() => {
        async function H() {
            try {
                let D = await vI9();
                Z(D.availableEnvironments), J(D.selectedEnvironment), I(D.selectedEnvironmentSource), B(null)
            } catch (D) {
                let F = D instanceof Error ? D.message : String(D);
                t(D instanceof Error ? D : Error(F)), K(F), B(null)
            }
        }
        H()
    }, []);

    function V(H) {
        if (H === "cancel") {
            A();
            return
        }
        B("updating");
        let D = G.find((F) => F.environment_id === H);
        if (!D) {
            A("Error: Selected environment not found");
            return
        }
        nB("localSettings", {
            remote: {
                defaultEnvironmentId: D.environment_id
            }
        }), A(`Set default remote environment to ${V1.bold(D.name)} (${D.environment_id})`)
    }
    if (Q === "loading") return f9.createElement(I6, {
        title: QfA,
        onCancel: A,
        hideInputGuide: !0
    }, f9.createElement(fI9, {
        message: "Loading environments…"
    }));
    if (W) return f9.createElement(I6, {
        title: QfA,
        onCancel: A
    }, f9.createElement(C, {
        color: "error"
    }, "Error: ", W));
    if (!Y) return f9.createElement(I6, {
        title: QfA,
        subtitle: gO0,
        onCancel: A
    }, f9.createElement(C, null, "No remote environments available."));
    if (G.length === 1) return f9.createElement(SZ7, {
        environment: Y,
        onDone: A
    });
    return f9.createElement(xZ7, {
        environments: G,
        selectedEnvironment: Y,
        selectedEnvironmentSource: X,
        loadingState: Q,
        onSelect: V,
        onCancel: A
    })
}

