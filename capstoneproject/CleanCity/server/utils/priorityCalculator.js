
const calculatePriority = (reportOrWasteType, collectionSize) => {
    const report =
        typeof reportOrWasteType === "object" && reportOrWasteType !== null
            ? reportOrWasteType
            : {
                wasteType: reportOrWasteType,
                collectionSize
            };

    const wasteType = String(report.wasteType || "Other")
        .trim()
        .toLowerCase()
        .replace(/[\s_-]+/g, "");

    const size = String(report.collectionSize || "Small")
        .trim()
        .toLowerCase();

    // Base priority by waste type
    const basePriorities = {
        medicine: 1,
        construction: 1,
        plastic: 2,
        ewaste: 2,
        household: 3,
        other: 4
    };

    const basePriority = basePriorities[wasteType] || 4;

    // Quantity levels
    const quantityLevels = {
        small: "Low",
        medium: "Medium",
        large: "High"
    };

    const quantityLevel = quantityLevels[size] || "Low";

    // Calculate final priority
    let priorityNumber;

    if (size === "large") {
        priorityNumber = 1;
    } else if (size === "medium") {
        priorityNumber = Math.max(1, basePriority - 1);
    } else {
        priorityNumber = basePriority;
    }

    const priorityTier = `P${priorityNumber}`;

    const priorityLevels = {
        P1: "High",
        P2: "High",
        P3: "Medium",
        P4: "Low"
    };

    const priorityScores = {
        P1: 100,
        P2: 70,
        P3: 40,
        P4: 10
    };

    return {
        priorityTier,
        priorityLevel: priorityLevels[priorityTier],
        priorityScore: priorityScores[priorityTier],
        priorityReason: `${report.wasteType || "Other"} waste with ${quantityLevel} quantity`,
        quantityLevel
    };
};

module.exports = calculatePriority;
