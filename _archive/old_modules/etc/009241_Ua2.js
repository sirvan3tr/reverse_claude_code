var Ua2 = U((Ca2) => {
    Object.defineProperty(Ca2, "__esModule", {
        value: !0
    });
    Ca2.createConfiguredNodePlugin = Ca2.createNodePlugin = void 0;
    var xe5 = Da2(),
        ye5 = FU0(),
        ve5 = CU0();

    function ke5(A) {
        A.updateEvent("context.library.name", "@segment/analytics-node"), A.updateEvent("context.library.version", ye5.version);
        let Q = (0, ve5.detectRuntime)();
        if (Q === "node") A.updateEvent("_metadata.nodeVersion", process.version);
        A.updateEvent("_metadata.jsRuntime", Q)
    }

    function za2(A) {
        function Q(B) {
            return ke5(B), A.enqueue(B)
        }
        return {
            name: "Segment.io",
            type: "destination",
            version: "1.0.0",
            isLoaded: () => !0,
            load: () => Promise.resolve(),
            alias: Q,
            group: Q,
            identify: Q,
            page: Q,
            screen: Q,
            track: Q
        }
    }
    Ca2.createNodePlugin = za2;
    var be5 = (A, Q) => {
        let B = new xe5.Publisher(A, Q);
        return {
            publisher: B,
            plugin: za2(B)
        }
    };
    Ca2.createConfiguredNodePlugin = be5
});
