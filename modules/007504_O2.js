function _O2(A, Q, B) {
    if (!HD()) return;
    if (Q?.systemPrompt) {
        let G = sT5(Q.systemPrompt),
            Z = Q.systemPrompt.slice(0, 500);
        if (A.setAttribute("system_prompt_hash", G), A.setAttribute("system_prompt_preview", Z), A.setAttribute("system_prompt_length", Q.systemPrompt.length), !SY1.has(G)) {
            SY1.add(G);
            let {
                content: Y,
                truncated: J
            } = Qd(Q.systemPrompt);
            VD("system_prompt", {
                system_prompt_hash: G,
                system_prompt: Y,
                system_prompt_length: String(Q.systemPrompt.length),
                ...J && {
                    system_prompt_truncated: "true"
                }
            })
        }
    }
    if (Q?.tools) try {
        let Z = JSON.parse(Q.tools).map((Y) => {
            let J = JSON.stringify(Y),
                X = BV0(J);
            return {
                name: typeof Y.name === "string" ? Y.name : "unknown",
                hash: X,
                json: J
            }
        });
        A.setAttribute("tools", JSON.stringify(Z.map(({
            name: Y,
            hash: J
        }) => ({
            name: Y,
            hash: J
        })))), A.setAttribute("tools_count", Z.length);
        for (let {
                name: Y,
                hash: J,
                json: X
            }
            of Z)
            if (!SY1.has(`tool_${J}`)) {
                SY1.add(`tool_${J}`);
                let {
                    content: I,
                    truncated: W
                } = Qd(X);
                VD("tool", {
                    tool_name: Y,
                    tool_hash: J,
                    tool: I,
                    ...W && {
                        tool_truncated: "true"
                    }
                })
            }
    } catch {
        A.setAttribute("tools_parse_error", !0)
    }
    if (B && B.length > 0 && Q?.querySource) {
        let G = Q.querySource,
            Z = OO2.get(G),
            Y = 0;
        if (Z)
            for (let X = 0; X < B.length; X++) {
                let I = B[X];
                if (I && MO2(I) === Z) {
                    Y = X + 1;
                    break
                }
            }
        let J = B.slice(Y).filter((X) => X.type === "user");
        if (J.length > 0) {
            let {
                contextParts: X,
                systemReminders: I
            } = eT5(J);
            if (X.length > 0) {
                let K = X.join(`

---

`),
                    {
                        content: V,
                        truncated: H
                    } = Qd(K);
                A.setAttributes({
                    new_context: V,
                    new_context_message_count: J.length,
                    ...H && {
                        new_context_truncated: !0,
                        new_context_original_length: K.length
                    }
                })
            }
            if (I.length > 0) {
                let K = I.join(`

---

`),
                    {
                        content: V,
                        truncated: H
                    } = Qd(K);
                A.setAttributes({
                    system_reminders: V,
                    system_reminders_count: I.length,
                    ...H && {
                        system_reminders_truncated: !0,
                        system_reminders_original_length: K.length
                    }
                })
            }
            let W = B[B.length - 1];
            if (W) OO2.set(G, MO2(W))
        }
    }
}

