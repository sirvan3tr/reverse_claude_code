function wZ7({
    args: A,
    onDone: Q
}) {
    let [B, G] = LQ(), Z = A === "default" ? null : A;
    return vS.useEffect(() => {
        async function Y() {
            if (Z && NZ7(Z)) {
                Q("Your plan doesn't include Opus in Claude Code. Turn on /extra-usage or /upgrade to Max to access it.", {
                    display: "system"
                });
                return
            }
            if (!Z) {
                J(null);
                return
            }
            if (qZ7(Z)) {
                J(Z);
                return
            }
            try {
                let {
                    valid: X,
                    error: I
                } = await MI9(Z);
                if (X) J(Z);
                else Q(I || `Model '${Z}' not found`, {
                    display: "system"
                })
            } catch (X) {
                Q(`Failed to validate model: ${X.message}`, {
                    display: "system"
                })
            }
        }

        function J(X) {
            G((I) => ({
                ...I,
                mainLoopModel: X,
                mainLoopModelForSession: null
            })), Q(`Set model to ${V1.bold(ly(X))}`)
        }
        Y()
    }, [Z, Q, G]), null
}

