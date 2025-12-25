function d77() {
    v9("vim-mode");
    let Q = b1().editorMode || "normal";
    if (Q === "emacs") Q = "normal";
    let B = Q === "normal" ? "vim" : "normal";
    return d0((G) => ({
        ...G,
        editorMode: B
    })), n("tengu_editor_mode_changed", {
        mode: B,
        source: "command"
    }), Promise.resolve({
        type: "text",
        value: `Editor mode set to ${B}. ${B==="vim"?"Use Escape key to toggle between INSERT and NORMAL modes.":"Using standard (readline) keyboard bindings."}`
    })
}
