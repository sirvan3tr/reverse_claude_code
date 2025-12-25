function JH1({
    onDone: A,
    isStandaloneDialog: Q
}) {
    AE.default.useEffect(() => {
        n("tengu_claude_md_includes_dialog_shown", {})
    }, []);

    function B(Z) {
        if (Z === "no") n("tengu_claude_md_external_includes_dialog_declined", {}), hZ((Y) => ({
            ...Y,
            hasClaudeMdExternalIncludesApproved: !1,
            hasClaudeMdExternalIncludesWarningShown: !0
        }));
        else n("tengu_claude_md_external_includes_dialog_accepted", {}), hZ((Y) => ({
            ...Y,
            hasClaudeMdExternalIncludesApproved: !0,
            hasClaudeMdExternalIncludesWarningShown: !0
        }));
        A()
    }
    let G = xQ();
    return x1((Z, Y) => {
        if (Y.escape) {
            B("no");
            return
        }
    }), AE.default.createElement(AE.default.Fragment, null, AE.default.createElement(T, {
        flexDirection: "column",
        gap: 1,
        paddingX: Q ? 1 : 0,
        marginBottom: 1,
        borderStyle: Q ? "round" : void 0,
        borderTop: Q,
        borderLeft: !1,
        borderRight: !1,
        borderBottom: !1,
        borderColor: "warning"
    }, AE.default.createElement(C, {
        bold: !0,
        color: "warning"
    }, "Allow external CLAUDE.md file imports?"), AE.default.createElement(C, null, "This project's CLAUDE.md imports files outside the current working directory. Never allow this for third-party repositories."), AE.default.createElement(C, {
        dimColor: !0
    }, "Important: Only use Claude Code with files you trust. Accessing untrusted files may pose security risks", " ", AE.default.createElement(X9, {
        url: "https://code.claude.com/docs/en/security"
    }), " "), AE.default.createElement(x0, {
        options: [{
            label: "Yes, allow external imports",
            value: "yes"
        }, {
            label: "No, disable external imports",
            value: "no"
        }],
        onChange: (Z) => B(Z),
        onCancel: () => B("no")
    })), Q && AE.default.createElement(T, {
        marginLeft: 1
    }, AE.default.createElement(C, {
        dimColor: !0
    }, G.pending ? AE.default.createElement(AE.default.Fragment, null, "Press ", G.keyName, " again to exit") : AE.default.createElement(uB, null, AE.default.createElement(M0, {
        shortcut: "Enter",
        action: "confirm"
    }), AE.default.createElement(M0, {
        shortcut: "Esc",
        action: "disable external includes"
    })))))
}
