var HKB = O(() => {
    iNA();
    ALA();
    WKB();
    kM = l(JA(), 1), _3 = kM.default.memo(function({
        children: Q
    }) {
        if (typeof Q !== "string") return kM.default.createElement(iU, null, String(Q));
        if (Q === "") return null;
        let B = Je8(Q);
        if (B.length === 0) return null;
        if (B.length === 1 && Object.keys(B[0].props).length === 0) return kM.default.createElement(iU, null, B[0].text);
        return kM.default.createElement(iU, null, B.map((G, Z) => {
            let {
                hyperlink: Y,
                ...J
            } = G.props, X = Object.keys(J).length > 0;
            if (Y) return X ? kM.default.createElement(X9, {
                key: Z,
                url: Y
            }, kM.default.createElement(VKB, {
                ...J
            }, G.text)) : kM.default.createElement(X9, {
                key: Z,
                url: Y
            }, G.text);
            return X ? kM.default.createElement(VKB, {
                key: Z,
                ...J
            }, G.text) : G.text
        }))
    });
    Ie8 = {
        black: "ansi:black",
        red: "ansi:red",
        green: "ansi:green",
        yellow: "ansi:yellow",
        blue: "ansi:blue",
        magenta: "ansi:magenta",
        cyan: "ansi:cyan",
        white: "ansi:white",
        brightBlack: "ansi:blackBright",
        brightRed: "ansi:redBright",
        brightGreen: "ansi:greenBright",
        brightYellow: "ansi:yellowBright",
        brightBlue: "ansi:blueBright",
        brightMagenta: "ansi:magentaBright",
        brightCyan: "ansi:cyanBright",
        brightWhite: "ansi:whiteBright"
    }
});

