var DzA = O(() => {
    xe0 = {
        fetch: globalThis.fetch ? globalThis.fetch.bind(globalThis) : void 0,
        SubtleCrypto: globalThis.crypto ? globalThis.crypto.subtle : void 0,
        EventSource: globalThis.EventSource
    }
});

