var bI2 = U((vI2) => {
    Object.defineProperty(vI2, "__esModule", {
        value: !0
    });
    vI2.getConflictResolutionRecipe = vI2.getDescriptionResolutionRecipe = vI2.getTypeConflictResolutionRecipe = vI2.getUnitConflictResolutionRecipe = vI2.getValueTypeConflictResolutionRecipe = vI2.getIncompatibilityDetails = void 0;

    function dK5(A, Q) {
        let B = "";
        if (A.unit !== Q.unit) B += `	- Unit '${A.unit}' does not match '${Q.unit}'
`;
        if (A.type !== Q.type) B += `	- Type '${A.type}' does not match '${Q.type}'
`;
        if (A.valueType !== Q.valueType) B += `	- Value Type '${A.valueType}' does not match '${Q.valueType}'
`;
        if (A.description !== Q.description) B += `	- Description '${A.description}' does not match '${Q.description}'
`;
        return B
    }
    vI2.getIncompatibilityDetails = dK5;

    function PI2(A, Q) {
        return `	- use valueType '${A.valueType}' on instrument creation or use an instrument name other than '${Q.name}'`
    }
    vI2.getValueTypeConflictResolutionRecipe = PI2;

    function SI2(A, Q) {
        return `	- use unit '${A.unit}' on instrument creation or use an instrument name other than '${Q.name}'`
    }
    vI2.getUnitConflictResolutionRecipe = SI2;

    function xI2(A, Q) {
        let B = {
                name: Q.name,
                type: Q.type,
                unit: Q.unit
            },
            G = JSON.stringify(B);
        return `	- create a new view with a name other than '${A.name}' and InstrumentSelector '${G}'`
    }
    vI2.getTypeConflictResolutionRecipe = xI2;

    function yI2(A, Q) {
        let B = {
                name: Q.name,
                type: Q.type,
                unit: Q.unit
            },
            G = JSON.stringify(B);
        return `	- create a new view with a name other than '${A.name}' and InstrumentSelector '${G}'
    	- OR - create a new view with the name ${A.name} and description '${A.description}' and InstrumentSelector ${G}
    	- OR - create a new view with the name ${Q.name} and description '${A.description}' and InstrumentSelector ${G}`
    }
    vI2.getDescriptionResolutionRecipe = yI2;

    function pK5(A, Q) {
        if (A.valueType !== Q.valueType) return PI2(A, Q);
        if (A.unit !== Q.unit) return SI2(A, Q);
        if (A.type !== Q.type) return xI2(A, Q);
        if (A.description !== Q.description) return yI2(A, Q);
        return ""
    }
    vI2.getConflictResolutionRecipe = pK5
});
