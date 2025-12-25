async function x82({
    client: {
        client: A,
        name: Q
    },
    tool: B,
    args: G,
    meta: Z,
    signal: Y
}) {
    let J = Date.now(),
        X, I;
    try {
        if (QQ(Q, `Calling MCP tool: ${B}`), X = setInterval(() => {
                let D = Date.now() - J,
                    E = `${Math.floor(D/1000)}s`;
                QQ(Q, `Tool '${B}' still running (${E} elapsed)`)
            }, 30000), dA2()) I = setInterval(() => {
            mA2()
        }, 50000);
        let W = await A.callTool({
            name: B,
            arguments: G,
            _meta: Z
        }, A$, {
            signal: Y,
            timeout: w2A()
        });
        if ("isError" in W && W.isError) {
            let D = "Unknown error";
            if ("content" in W && Array.isArray(W.content) && W.content.length > 0) {
                let F = W.content[0];
                if (F && typeof F === "object" && "text" in F) D = F.text
            } else if ("error" in W) D = String(W.error);
            throw pY(Q, D), Error(D)
        }
        let K = Date.now() - J,
            V = K < 1000 ? `${K}ms` : K < 60000 ? `${Math.floor(K/1000)}s` : `${Math.floor(K/60000)}m ${Math.floor(K%60000/1000)}s`;
        QQ(Q, `Tool '${B}' completed successfully in ${V}`);
        let H = j12(Q);
        if (H) n("tengu_code_indexing_tool_used", {
            tool: H,
            source: "mcp",
            success: !0
        });
        return await L85(W, B, Q)
    } catch (W) {
        if (X !== void 0) clearInterval(X);
        if (I !== void 0) clearInterval(I);
        let K = Date.now() - J;
        if (W instanceof Error && W.name !== "AbortError") QQ(Q, `Tool '${B}' failed after ${Math.floor(K/1000)}s: ${W.message}`);
        if (!(W instanceof Error) || W.name !== "AbortError") throw W
    } finally {
        if (X !== void 0) clearInterval(X);
        if (I !== void 0) clearInterval(I)
    }
}

