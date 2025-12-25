function MZ7({
    tagName: A,
    onDone: Q
}) {
    let [B, G] = i6.useState(!1), [Z, Y] = i6.useState(null), J = Sa(A).trim();
    if (i6.useEffect(() => {
            let X = h0();
            if (!X) {
                Q("No active session to tag", {
                    display: "system"
                });
                return
            }
            if (!J) {
                Q("Tag name cannot be empty", {
                    display: "system"
                });
                return
            }
            Y(X);
            let I = F12(X);
            if (I === J) n("tengu_tag_command_remove_prompt", {}), G(!0);
            else n("tengu_tag_command_add", {
                is_replacing: !!I
            }), (async () => {
                let K = VP();
                await C50(X, J, K), Q(`Tagged session with ${V1.cyan(`#${J}`)}`, {
                    display: "system"
                })
            })()
        }, [J, Q]), B && Z) return i6.createElement(OZ7, {
        tagName: J,
        onConfirm: async () => {
            n("tengu_tag_command_remove_confirmed", {});
            let X = VP();
            await C50(Z, "", X), Q(`Removed tag ${V1.cyan(`#${J}`)}`, {
                display: "system"
            })
        },
        onCancel: () => {
            n("tengu_tag_command_remove_cancelled", {}), Q(`Kept tag ${V1.cyan(`#${J}`)}`, {
                display: "system"
            })
        }
    });
    return null
}

