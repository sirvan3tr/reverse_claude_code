async function Rd2(A, Q, B, G = [], Z = []) {
    let Y = await A.getPromptForCommand(Q, B),
        J = Ra5(A, Q);
    k(`Metadata string for ${A.userFacingName()}:`), k(`  ${J.substring(0,200)}`);
    let X = (J.match(/<command-message>/g) || []).length;
    k(`  command-message tags in metadata: ${X}`);
    let I = G4A(A.allowedTools ?? []),
        W = Z.length > 0 || G.length > 0 ? [...Z, ...G, ...Y] : Y,
        K = $d([f0({
            content: W
        })], void 0),
        V = await DX1(FHA(Y.filter((D) => D.type === "text").map((D) => D.text).join(" "), B, null, [], B.messages, "repl_main_thread")),
        H = [f0({
            content: J
        }), f0({
            content: W,
            isMeta: !0
        }), ...V, Q4({
            type: "command_permissions",
            allowedTools: I,
            model: A.model
        })];
    return k(`processPromptSlashCommand creating ${H.length} messages for ${A.userFacingName()}`), H.forEach((D, F) => {
        if (D.type === "user" && "message" in D) {
            let E = typeof D.message.content === "string" ? D.message.content : JSON.stringify(D.message.content),
                z = "isMeta" in D && D.isMeta ? " [META]" : "",
                $ = E.substring(0, 200);
            k(`  Message ${F+1}${z}: ${$}`)
        } else if (D.type === "attachment") k(`  Message ${F+1}: [ATTACHMENT]`)
    }), {
        messages: H,
        shouldQuery: !0,
        allowedTools: I,
        maxThinkingTokens: K > 0 ? K : void 0,
        model: A.model,
        command: A
    }
}
