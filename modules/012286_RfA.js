async function RfA(A, Q, B, G) {
    let Z = Date.now();
    try {
        let Y = await Q();
        if (!mz()) {
            let J = typeof B === "function" ? B(Y) : B || {};
            await tp("tengu_mcp_cli_command_executed", {
                command: A,
                success: !0,
                duration_ms: Date.now() - Z,
                ...J
            })
        }
        return {
            success: !0,
            data: Y
        }
    } catch (Y) {
        let J = Y instanceof Error ? Y : Error(String(Y));
        if (console.error(V1.red("Error:"), J.message), !mz()) {
            let X = typeof B === "object" ? B : {};
            await tp("tengu_mcp_cli_command_executed", {
                command: A,
                success: !1,
                error_type: J.constructor.name,
                duration_ms: Date.now() - Z,
                ...X,
                ...G
            })
        }
        return {
            success: !1,
            error: J
        }
    }
}

