function E85(A, Q, B) {
    if (B) return B31(A, [], {
        verbose: B
    });
    let G = null;
    switch (Q) {
        case "navigate":
            G = "Navigation completed";
            break;
        case "tabs_create_mcp":
            G = "Tab created";
            break;
        case "tabs_context_mcp":
            G = "Tabs read";
            break;
        case "form_input":
            G = "Input completed";
            break;
        case "computer":
            G = "Action completed";
            break;
        case "resize_window":
            G = "Window resized";
            break;
        case "find":
            G = "Search completed";
            break;
        case "gif_creator":
            G = "GIF action completed";
            break;
        case "read_console_messages":
            G = "Console messages retrieved";
            break;
        case "read_network_requests":
            G = "Network requests retrieved";
            break;
        case "shortcuts_get":
            G = "Shortcut retrieved";
            break;
        case "shortcuts_list":
            G = "Shortcuts retrieved";
            break
    }
    if (G) return OP.createElement(k0, {
        height: 1
    }, OP.createElement(C, {
        dimColor: !0
    }, G));
    return null
}

