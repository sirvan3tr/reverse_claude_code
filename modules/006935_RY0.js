var RY0 = U((D3) => {
    var yJ5 = D3 && D3.__importDefault || function(A) {
        return A && A.__esModule ? A : {
            default: A
        }
    };
    Object.defineProperty(D3, "__esModule", {
        value: !0
    });
    D3.parse = D3.stringify = D3.toJson = D3.fromJson = D3.DEFAULT_THEME = D3.plain = void 0;
    var LI = yJ5(zZ2()),
        vJ5 = function(A) {
            return A
        };
    D3.plain = vJ5;
    D3.DEFAULT_THEME = {
        keyword: LI.default.blue,
        built_in: LI.default.cyan,
        type: LI.default.cyan.dim,
        literal: LI.default.blue,
        number: LI.default.green,
        regexp: LI.default.red,
        string: LI.default.red,
        subst: D3.plain,
        symbol: D3.plain,
        class: LI.default.blue,
        function: LI.default.yellow,
        title: D3.plain,
        params: D3.plain,
        comment: LI.default.green,
        doctag: LI.default.green,
        meta: LI.default.grey,
        "meta-keyword": D3.plain,
        "meta-string": D3.plain,
        section: D3.plain,
        tag: LI.default.grey,
        name: LI.default.blue,
        "builtin-name": D3.plain,
        attr: LI.default.cyan,
        attribute: D3.plain,
        variable: D3.plain,
        bullet: D3.plain,
        code: D3.plain,
        emphasis: LI.default.italic,
        strong: LI.default.bold,
        formula: D3.plain,
        link: LI.default.underline,
        quote: D3.plain,
        "selector-tag": D3.plain,
        "selector-id": D3.plain,
        "selector-class": D3.plain,
        "selector-attr": D3.plain,
        "selector-pseudo": D3.plain,
        "template-tag": D3.plain,
        "template-variable": D3.plain,
        addition: LI.default.green,
        deletion: LI.default.red,
        default: D3.plain
    };

    function CZ2(A) {
        var Q = {};
        for (var B = 0, G = Object.keys(A); B < G.length; B++) {
            var Z = G[B],
                Y = A[Z];
            if (Array.isArray(Y)) Q[Z] = Y.reduce(function(J, X) {
                return X === "plain" ? D3.plain : J[X]
            }, LI.default);
            else Q[Z] = LI.default[Y]
        }
        return Q
    }
    D3.fromJson = CZ2;

    function $Z2(A) {
        var Q = {};
        for (var B = 0, G = Object.keys(Q); B < G.length; B++) {
            var Z = G[B],
                Y = Q[Z];
            Q[Z] = Y._styles
        }
        return Q
    }
    D3.toJson = $Z2;

    function kJ5(A) {
        return JSON.stringify($Z2(A))
    }
    D3.stringify = kJ5;

    function bJ5(A) {
        return CZ2(JSON.parse(A))
    }
    D3.parse = bJ5
});
