var JZA = U(($1G, zcQ) => {
    var {
        webidl: u9
    } = BF(), {
        kEnumerableProperty: hU
    } = N3(), {
        kConstruct: EcQ
    } = bJ(), {
        MessagePort: XV8
    } = LA("node:worker_threads");
    class CN extends Event {
        #A;
        constructor(A, Q = {}) {
            if (A === EcQ) {
                super(arguments[1], arguments[2]);
                u9.util.markAsUncloneable(this);
                return
            }
            let B = "MessageEvent constructor";
            u9.argumentLengthCheck(arguments, 1, B), A = u9.converters.DOMString(A, B, "type"), Q = u9.converters.MessageEventInit(Q, B, "eventInitDict");
            super(A, Q);
            this.#A = Q, u9.util.markAsUncloneable(this)
        }
        get data() {
            return u9.brandCheck(this, CN), this.#A.data
        }
        get origin() {
            return u9.brandCheck(this, CN), this.#A.origin
        }
        get lastEventId() {
            return u9.brandCheck(this, CN), this.#A.lastEventId
        }
        get source() {
            return u9.brandCheck(this, CN), this.#A.source
        }
        get ports() {
            if (u9.brandCheck(this, CN), !Object.isFrozen(this.#A.ports)) Object.freeze(this.#A.ports);
            return this.#A.ports
        }
        initMessageEvent(A, Q = !1, B = !1, G = null, Z = "", Y = "", J = null, X = []) {
            return u9.brandCheck(this, CN), u9.argumentLengthCheck(arguments, 1, "MessageEvent.initMessageEvent"), new CN(A, {
                bubbles: Q,
                cancelable: B,
                data: G,
                origin: Z,
                lastEventId: Y,
                source: J,
                ports: X
            })
        }
        static createFastMessageEvent(A, Q) {
            let B = new CN(EcQ, A, Q);
            return B.#A = Q, B.#A.data ??= null, B.#A.origin ??= "", B.#A.lastEventId ??= "", B.#A.source ??= null, B.#A.ports ??= [], B
        }
    }
    var {
        createFastMessageEvent: IV8
    } = CN;
    delete CN.createFastMessageEvent;
    class YZA extends Event {
        #A;
        constructor(A, Q = {}) {
            u9.argumentLengthCheck(arguments, 1, "CloseEvent constructor"), A = u9.converters.DOMString(A, "CloseEvent constructor", "type"), Q = u9.converters.CloseEventInit(Q);
            super(A, Q);
            this.#A = Q, u9.util.markAsUncloneable(this)
        }
        get wasClean() {
            return u9.brandCheck(this, YZA), this.#A.wasClean
        }
        get code() {
            return u9.brandCheck(this, YZA), this.#A.code
        }
        get reason() {
            return u9.brandCheck(this, YZA), this.#A.reason
        }
    }
    class sl extends Event {
        #A;
        constructor(A, Q) {
            u9.argumentLengthCheck(arguments, 1, "ErrorEvent constructor");
            super(A, Q);
            u9.util.markAsUncloneable(this), A = u9.converters.DOMString(A, "ErrorEvent constructor", "type"), Q = u9.converters.ErrorEventInit(Q ?? {}), this.#A = Q
        }
        get message() {
            return u9.brandCheck(this, sl), this.#A.message
        }
        get filename() {
            return u9.brandCheck(this, sl), this.#A.filename
        }
        get lineno() {
            return u9.brandCheck(this, sl), this.#A.lineno
        }
        get colno() {
            return u9.brandCheck(this, sl), this.#A.colno
        }
        get error() {
            return u9.brandCheck(this, sl), this.#A.error
        }
    }
    Object.defineProperties(CN.prototype, {
        [Symbol.toStringTag]: {
            value: "MessageEvent",
            configurable: !0
        },
        data: hU,
        origin: hU,
        lastEventId: hU,
        source: hU,
        ports: hU,
        initMessageEvent: hU
    });
    Object.defineProperties(YZA.prototype, {
        [Symbol.toStringTag]: {
            value: "CloseEvent",
            configurable: !0
        },
        reason: hU,
        code: hU,
        wasClean: hU
    });
    Object.defineProperties(sl.prototype, {
        [Symbol.toStringTag]: {
            value: "ErrorEvent",
            configurable: !0
        },
        message: hU,
        filename: hU,
        lineno: hU,
        colno: hU,
        error: hU
    });
    u9.converters.MessagePort = u9.interfaceConverter(XV8);
    u9.converters["sequence<MessagePort>"] = u9.sequenceConverter(u9.converters.MessagePort);
    var Yg1 = [{
        key: "bubbles",
        converter: u9.converters.boolean,
        defaultValue: () => !1
    }, {
        key: "cancelable",
        converter: u9.converters.boolean,
        defaultValue: () => !1
    }, {
        key: "composed",
        converter: u9.converters.boolean,
        defaultValue: () => !1
    }];
    u9.converters.MessageEventInit = u9.dictionaryConverter([...Yg1, {
        key: "data",
        converter: u9.converters.any,
        defaultValue: () => null
    }, {
        key: "origin",
        converter: u9.converters.USVString,
        defaultValue: () => ""
    }, {
        key: "lastEventId",
        converter: u9.converters.DOMString,
        defaultValue: () => ""
    }, {
        key: "source",
        converter: u9.nullableConverter(u9.converters.MessagePort),
        defaultValue: () => null
    }, {
        key: "ports",
        converter: u9.converters["sequence<MessagePort>"],
        defaultValue: () => []
    }]);
    u9.converters.CloseEventInit = u9.dictionaryConverter([...Yg1, {
        key: "wasClean",
        converter: u9.converters.boolean,
        defaultValue: () => !1
    }, {
        key: "code",
        converter: u9.converters["unsigned short"],
        defaultValue: () => 0
    }, {
        key: "reason",
        converter: u9.converters.USVString,
        defaultValue: () => ""
    }]);
    u9.converters.ErrorEventInit = u9.dictionaryConverter([...Yg1, {
        key: "message",
        converter: u9.converters.DOMString,
        defaultValue: () => ""
    }, {
        key: "filename",
        converter: u9.converters.USVString,
        defaultValue: () => ""
    }, {
        key: "lineno",
        converter: u9.converters["unsigned long"],
        defaultValue: () => 0
    }, {
        key: "colno",
        converter: u9.converters["unsigned long"],
        defaultValue: () => 0
    }, {
        key: "error",
        converter: u9.converters.any
    }]);
    zcQ.exports = {
        MessageEvent: CN,
        CloseEvent: YZA,
        ErrorEvent: sl,
        createFastMessageEvent: IV8
    }
});
