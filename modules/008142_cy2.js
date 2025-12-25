function cy2(A, Q, B) {
    switch (A.name) {
        case DyA: {
            let G = Jz(B);
            if (G) return {
                ...Q,
                plan: G
            };
            return Q
        }
        case M9.name: {
            let G = M9.inputSchema.parse(Q),
                {
                    command: Z,
                    timeout: Y,
                    description: J,
                    run_in_background: X
                } = G,
                I = Z.replace(`cd ${t1()} && `, "");
            if (I = I.replace(/\\\\;/g, "\\;"), /^echo\s+["']?[^|&;><]*["']?$/i.test(I.trim())) n("tengu_bash_tool_simple_echo", {});
            return {
                command: I,
                description: J,
                ...Y ? {
                    timeout: Y
                } : {},
                ...J ? {
                    description: J
                } : {},
                ...X ? {
                    run_in_background: X
                } : {},
                ..."dangerouslyDisableSandbox" in G && G.dangerouslyDisableSandbox ? {
                    dangerouslyDisableSandbox: G.dangerouslyDisableSandbox
                } : {}
            }
        }
        case qz.name: {
            let G = qz.inputSchema.parse(Q),
                {
                    file_path: Z,
                    edits: Y
                } = aY2({
                    file_path: G.file_path,
                    edits: [{
                        old_string: G.old_string,
                        new_string: G.new_string,
                        replace_all: G.replace_all
                    }]
                });
            return {
                replace_all: Y[0].replace_all,
                file_path: Z,
                old_string: Y[0].old_string,
                new_string: Y[0].new_string
            }
        }
        case PV.name: {
            let G = PV.inputSchema.parse(Q);
            return {
                file_path: G.file_path,
                content: VJ0(G.content)
            }
        }
        case uw: {
            let G = Q,
                Z = G.task_id ?? G.agentId ?? G.bash_id,
                Y = G.timeout ?? (typeof G.wait_up_to === "number" ? G.wait_up_to * 1000 : void 0);
            return {
                task_id: Z ?? "",
                block: G.block ?? !0,
                timeout: Y ?? 30000
            }
        }
        default:
            return Q
    }
}

