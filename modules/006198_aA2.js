async function aA2() {
    let {
        accessToken: A,
        orgUUID: Q
    } = await KP(), B = `${D9().BASE_API_URL}/v1/sessions`;
    try {
        let G = {
                ..._V(A),
                "x-organization-uuid": Q
            },
            Z = await Ns3(B, {
                headers: G
            });
        if (Z.status !== 200) throw Error(`Failed to fetch code sessions: ${Z.statusText}`);
        return Z.data.data.map((J) => {
            let X = J.session_context.sources.find((W) => W.type === "git_repository"),
                I = null;
            if (X?.url) {
                let W = bBA(X.url);
                if (W) {
                    let [K, V] = W.split("/");
                    if (K && V) I = {
                        name: V,
                        owner: {
                            login: K
                        },
                        default_branch: X.revision || void 0
                    }
                }
            }
            return {
                id: J.id,
                title: J.title || "Untitled",
                description: "",
                status: J.session_status,
                repo: I,
                turns: [],
                created_at: J.created_at,
                updated_at: J.updated_at
            }
        })
    } catch (G) {
        let Z = G instanceof Error ? G : Error(String(G));
        throw t(Z), G
    }
}

