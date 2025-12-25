function HAQ(A) {
    return {
        ...A.user.attributes,
        ...A.user.attributeOverrides
    }
}

