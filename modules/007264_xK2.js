var xK2 = U((qEZ, SK2) => {
    SK2.exports = TG1;

    function TG1() {
        this._listeners = {}
    }
    TG1.prototype.on = function(Q, B, G) {
        return (this._listeners[Q] || (this._listeners[Q] = [])).push({
            fn: B,
            ctx: G || this
        }), this
    };
    TG1.prototype.off = function(Q, B) {
        if (Q === void 0) this._listeners = {};
        else if (B === void 0) this._listeners[Q] = [];
        else {
            var G = this._listeners[Q];
            for (var Z = 0; Z < G.length;)
                if (G[Z].fn === B) G.splice(Z, 1);
                else ++Z
        }
        return this
    };
    TG1.prototype.emit = function(Q) {
        var B = this._listeners[Q];
        if (B) {
            var G = [],
                Z = 1;
            for (; Z < arguments.length;) G.push(arguments[Z++]);
            for (Z = 0; Z < B.length;) B[Z].fn.apply(B[Z++].ctx, G)
        }
        return this
    }
});
