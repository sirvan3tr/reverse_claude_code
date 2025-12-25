var NJ9 = O(() => {
    K2();
    IL();
    zG7 = {
        type: "local",
        name: "files",
        description: "List all files currently in context",
        isEnabled: () => !1,
        isHidden: !1,
        supportsNonInteractive: !0,
        async call(A, Q) {
            let B = Q.readFileState ? vk(Q.readFileState) : [];
            if (B.length === 0) return {
                type: "text",
                value: "No files in context"
            };
            return {
                type: "text",
                value: `Files in context:
${B.map((Z)=>EG7(t1(),Z)).join(`
`)}`
            }
        },
        userFacingName() {
            return "files"
        }
    }, qJ9 = zG7
});
