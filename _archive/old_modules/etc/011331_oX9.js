var oX9 = O(() => {
    KZ();
    iG7 = {
        description: "Restore the code and/or conversation to a previous point",
        name: "rewind",
        aliases: ["checkpoint"],
        userFacingName: () => "rewind",
        argumentHint: "",
        isEnabled: () => !0,
        type: "local",
        isHidden: !1,
        supportsNonInteractive: !1,
        async call(A, Q) {
            if (v9("rewind"), Q.openMessageSelector) Q.openMessageSelector();
            return {
                type: "skip"
            }
        }
    }, aX9 = iG7
});
