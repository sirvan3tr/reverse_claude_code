var FZ9 = U((b57) => {
    var k57 = yL0();
    b57.render = k57.render;
    b57.renderToFile = function(Q, B, G, Z) {
        if (typeof Z > "u") Z = G, G = void 0;
        let Y = LA("fs"),
            X = '<?xml version="1.0" encoding="utf-8"?><!DOCTYPE svg PUBLIC "-//W3C//DTD SVG 1.1//EN" "http://www.w3.org/Graphics/SVG/1.1/DTD/svg11.dtd">' + b57.render(B, G);
        Y.writeFile(Q, X, Z)
    }
});
