var Pq0 = O(() => {
    o2();
    FSA();
    A49();
    bB7 = m.strictObject({
        shell_id: m.string().describe("The ID of the background shell to kill")
    }), fB7 = m.object({
        message: m.string().describe("Status message about the operation"),
        shell_id: m.string().describe("The ID of the shell that was killed")
    }), kV1 = {
        name: vV1,
        userFacingName: () => "Kill Shell",
        inputSchema: bB7,
        outputSchema: fB7,
        isEnabled() {
            return !0
        },
        isConcurrencySafe() {
            return !0
        },
        isReadOnly() {
            return !1
        },
        async checkPermissions(A) {
            return {
                behavior: "allow",
                updatedInput: A
            }
        },
        async validateInput({
            shell_id: A
        }, {
            getAppState: Q
        }) {
            let G = (await Q()).tasks?.[A];
            if (!G) return {
                result: !1,
                message: `No shell found with ID: ${A}`,
                errorCode: 1
            };
            if (G.type !== "local_bash") return {
                result: !1,
                message: `Task ${A} is not a local bash task`,
                errorCode: 2
            };
            return {
                result: !0
            }
        },
        async description() {
            return "Kill a background bash shell by ID"
        },
        async prompt() {
            return a99
        },
        mapToolResultToToolResultBlockParam(A, Q) {
            return {
                tool_use_id: Q,
                type: "tool_result",
                content: JSON.stringify(A)
            }
        },
        renderToolUseMessage: o99,
        renderToolUseProgressMessage: r99,
        renderToolUseRejectedMessage: s99,
        renderToolUseErrorMessage: t99,
        renderToolResultMessage: e99,
        async call({
            shell_id: A
        }, {
            getAppState: Q,
            setAppState: B,
            abortController: G
        }) {
            let Y = (await Q()).tasks?.[A];
            if (!Y) throw Error(`No shell found with ID: ${A}`);
            if (Y.type !== "local_bash") throw Error(`Task ${A} is not a local bash task`);
            if (Y.status !== "running") throw Error(`Shell ${A} is not running, so cannot be killed (status: ${Y.status})`);
            return await So.kill(A, {
                abortController: G,
                getAppState: Q,
                setAppState: B
            }), {
                data: {
                    message: `Successfully killed shell: ${A} (${Y.command})`,
                    shell_id: A
                }
            }
        }
    }
});

