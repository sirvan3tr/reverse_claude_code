function Sl1(A, Q) {
    if (Q.length === 0) return;
    let B = vWB;
    for (let G of Q) switch (G.type) {
        case "stdout":
            B += G.content;
            break;
        case "clear":
            if (G.count > 0) B += aJB(G.count);
            break;
        case "clearTerminal":
            B += Pl1();
            break;
        case "cursorHide":
            B += aNA;
            break;
        case "cursorShow":
            B += e1A;
            break;
        case "cursorMove":
            B += nJB(G.x, G.y);
            break;
        case "carriageReturn":
            B += "\r";
            break;
        case "resolvePendingWrap":
            B += " \b";
            break;
        case "hyperlink":
            B += dWB(G.uri);
            break;
        case "style":
            B += RN(G.codes);
            break;
        case "progress":
            if (ut8()) B += mt8(G.state);
            break
    }
    B += kWB, A.stdout.write(B)
}

