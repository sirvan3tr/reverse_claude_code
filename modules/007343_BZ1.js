var BZ1 = U((AE2) => {
    Object.defineProperty(AE2, "__esModule", {
        value: !0
    });
    AE2.registerAdminService = tC5;
    AE2.addAdminServicesToServer = eC5;
    var eF2 = [];

    function tC5(A, Q) {
        eF2.push({
            getServiceDefinition: A,
            getHandlers: Q
        })
    }

    function eC5(A) {
        for (let {
                getServiceDefinition: Q,
                getHandlers: B
            }
            of eF2) A.addService(Q(), B())
    }
});
