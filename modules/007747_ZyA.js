async function ZyA(A) {
    let {
        initialMessage: Q,
        description: B,
        signal: G
    } = A;
    try {
        await Vg();
        let Z = d6()?.accessToken;
        if (!Z) return t(Error("No access token found for remote session creation")), null;
        let Y = await By();
        if (!Y) return t(Error("Unable to get organization UUID for remote session creation")), null;
        let J = await WP(),
            X = null,
            I = null,
            {
                title: W,
                branchName: K
            } = await Zx5(B || Q || "Background task", G);
        if (J) {
            let [P, b] = J.split("/");
            if (P && b) X = {
                type: "git_repository",
                url: `https://github.com/${P}/${b}`,
                revision: A.branchName
            }, I = {
                type: "git_repository",
                git_info: {
                    type: "github",
                    repo: `${P}/${b}`,
                    branches: [K]
                }
            };
            else t(Error(`Invalid repository format: ${J} - expected 'owner/name'`))
        }
        let V = await KHA();
        if (!V || V.length === 0) return t(Error("No environments available for session creation")), null;
        let D = zQ()?.remote?.defaultEnvironmentId,
            F = V[0];
        if (D) {
            let P = V.find((b) => b.environment_id === D);
            if (P) F = P, k(`Using configured default environment: ${D}`);
            else k(`Configured default environment ${D} not found in available environments, using first available`)
        }
        if (!F) return t(Error("No environments available for session creation")), null;
        let E = F.environment_id;
        k(`Selected environment: ${E} (${F.name})`);
        let z = `${D9().BASE_API_URL}/v1/sessions`,
            $ = {
                ..._V(Z),
                "x-organization-uuid": Y
            },
            L = {
                sources: X ? [X] : [],
                outcomes: I ? [I] : [],
                model: p3()
            },
            N = Q ? [{
                type: "event",
                data: {
                    uuid: Ax5(),
                    session_id: "",
                    type: "user",
                    parent_tool_use_id: null,
                    message: {
                        role: "user",
                        content: Q
                    }
                }
            }] : [],
            M = {
                title: W,
                events: N,
                session_context: L,
                environment_id: E
            };
        k(`Creating session with payload: ${JSON.stringify(M,null,2)}`);
        let R = await SQ.post(z, M, {
            headers: $,
            signal: G
        });
        if (R.status !== 200 && R.status !== 201) return t(Error(`API request failed with status ${R.status}: ${R.statusText}

Response data: ${JSON.stringify(R.data,null,2)}`)), null;
        let j = R.data;
        if (j && typeof j.id === "string") return k(`Successfully created remote session: ${j.id}`), {
            id: j.id,
            title: j.title || W
        };
        return t(Error(`Cannot determine session ID from API response: ${JSON.stringify(R.data)}`)), null
    } catch (Z) {
        let Y = Z instanceof Error ? Z : Error(String(Z));
        return t(Y), null
    }
}
