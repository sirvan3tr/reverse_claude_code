function D85(A, Q) {
    let B = A.tabId;
    if (typeof B === "number") F82(B);
    let G = [];
    switch (Q) {
        case "navigate":
            if (typeof A.url === "string") try {
                let Z = new URL(A.url);
                G.push(Z.hostname)
            } catch {
                G.push(RPA(A.url, 30))
            }
            break;
        case "find":
            if (typeof A.query === "string") G.push(`pattern: ${RPA(A.query,30)}`);
            break;
        case "computer":
            if (typeof A.action === "string") {
                let Z = A.action;
                if (Z === "left_click" || Z === "right_click" || Z === "double_click" || Z === "middle_click")
                    if (typeof A.ref === "string") G.push(`${Z} on ${A.ref}`);
                    else if (Array.isArray(A.coordinate)) G.push(`${Z} at (${A.coordinate.join(", ")})`);
                else G.push(Z);
                else if (Z === "type" && typeof A.text === "string") G.push(`type "${RPA(A.text,15)}"`);
                else if (Z === "key" && typeof A.text === "string") G.push(`key ${A.text}`);
                else if (Z === "scroll" && typeof A.scroll_direction === "string") G.push(`scroll ${A.scroll_direction}`);
                else if (Z === "wait" && typeof A.duration === "number") G.push(`wait ${A.duration}s`);
                else if (Z === "left_click_drag") G.push("drag");
                else G.push(Z)
            }
            break;
        case "gif_creator":
            if (typeof A.action === "string") G.push(`${A.action}`);
            break;
        case "resize_window":
            if (typeof A.width === "number" && typeof A.height === "number") G.push(`${A.width}x${A.height}`);
            break;
        case "read_console_messages":
            if (typeof A.pattern === "string") G.push(`pattern: ${RPA(A.pattern,20)}`);
            if (A.onlyErrors === !0) G.push("errors only");
            break;
        case "read_network_requests":
            if (typeof A.urlPattern === "string") G.push(`pattern: ${RPA(A.urlPattern,20)}`);
            break;
        case "shortcuts_get":
            if (typeof A.command === "string") G.push(`/${A.command}`);
            else if (typeof A.shortcutId === "string") G.push(`shortcut_id: ${A.shortcutId}`);
            break
    }
    return G.join(", ") || null
}

