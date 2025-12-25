var ypQ = U((J1G, xpQ) => {
    var {
        webidl: zN
    } = BF(), moA = Symbol("ProgressEvent state");
    class swA extends Event {
        constructor(A, Q = {}) {
            A = zN.converters.DOMString(A, "ProgressEvent constructor", "type"), Q = zN.converters.ProgressEventInit(Q ?? {});
            super(A, Q);
            this[moA] = {
                lengthComputable: Q.lengthComputable,
                loaded: Q.loaded,
                total: Q.total
            }
        }
        get lengthComputable() {
            return zN.brandCheck(this, swA), this[moA].lengthComputable
        }
        get loaded() {
            return zN.brandCheck(this, swA), this[moA].loaded
        }
        get total() {
            return zN.brandCheck(this, swA), this[moA].total
        }
    }
    zN.converters.ProgressEventInit = zN.dictionaryConverter([{
        key: "lengthComputable",
        converter: zN.converters.boolean,
        defaultValue: () => !1
    }, {
        key: "loaded",
        converter: zN.converters["unsigned long long"],
        defaultValue: () => 0
    }, {
        key: "total",
        converter: zN.converters["unsigned long long"],
        defaultValue: () => 0
    }, {
        key: "bubbles",
        converter: zN.converters.boolean,
        defaultValue: () => !1
    }, {
        key: "cancelable",
        converter: zN.converters.boolean,
        defaultValue: () => !1
    }, {
        key: "composed",
        converter: zN.converters.boolean,
        defaultValue: () => !1
    }]);
    xpQ.exports = {
        ProgressEvent: swA
    }
});
