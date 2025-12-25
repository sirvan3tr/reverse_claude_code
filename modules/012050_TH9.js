var TH9 = O(() => {
    jH9 = {
        control: {
            title: "Do you trust the files in this folder?",
            bodyText: null,
            showDetailedPermissions: !0,
            learnMoreText: "Learn more",
            yesButtonLabel: "Yes, proceed",
            noButtonLabel: "No, exit"
        },
        variant_positive_attitude: {
            title: "Ready to code here?",
            bodyText: `I'll need permission to work with your files.

This means I can:
- Read any file in this folder
- Create, edit, or delete files
- Run commands (like npm, git, tests, ls, rm)
- Use tools defined in .mcp.json`,
            showDetailedPermissions: !1,
            learnMoreText: "Learn more",
            yesButtonLabel: "Yes, continue",
            noButtonLabel: "No, exit"
        },
        variant_normalize_action: {
            title: "Accessing workspace:",
            bodyText: `Quick safety check: Is this a project you created or one you trust? (Like your own code, a well-known open source project, or work from your team). If not, take a moment to review what's in this folder first.

Claude Code'll be able to read, edit, and execute files here.`,
            showDetailedPermissions: !1,
            learnMoreText: "Security guide",
            yesButtonLabel: "Yes, I trust this folder",
            noButtonLabel: "No, exit"
        },
        variant_explicit: {
            title: "Do you want to work in this folder?",
            bodyText: `In order to work in this folder, we need your permission for Claude Code to read, edit, and execute files.

If this folder has malicious code or untrusted scripts, Claude Code could run them while trying to help.

Only continue if this is your code or a project you trust.`,
            showDetailedPermissions: !1,
            learnMoreText: "Security details",
            yesButtonLabel: "Yes, continue",
            noButtonLabel: "No, exit"
        }
    }
});
