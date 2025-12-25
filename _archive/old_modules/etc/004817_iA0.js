async function iA0(A, Q, B, G, Z, Y, J) {
    J?.addQueueMeasurement(O0.AuthorityFactoryCreateDiscoveredInstance, Y);
    let X = OV.transformCIAMAuthority(fB1(A)),
        I = new OV(X, Q, B, G, Z, Y, J);
    try {
        return await D5(I.resolveEndpointsAsync.bind(I), O0.AuthorityResolveEndpointsAsync, Z, J, Y)(), I
    } catch (W) {
        throw YQ(mC)
    }
}
