"use strict";

/**
 * Sample bicycle configuration catalog for Aurora Cycles (ENG-18575).
 * Note: Sample data provided for frontend configuration demonstration.
 */
window.AuroraCatalog = Object.freeze({
    models: [
        {
            id: "aurora-r1",
            name: "Aurora R1 Carbon",
            category: "Road",
            weight: "7.8 kg",
            material: "Carbon Fiber",
            description: "Endurance road geometry engineered for long-distance efficiency and crisp handling.",
            basePrice: 48000
        },
        {
            id: "aurora-m2",
            name: "Aurora M2 Trail",
            category: "Mountain",
            weight: "12.4 kg",
            material: "Hydroformed Alloy",
            description: "Reinforced trail frame built for steep climbs, technical descents, and rough terrain.",
            basePrice: 42000
        },
        {
            id: "aurora-c1",
            name: "Aurora C1 Commuter",
            category: "City",
            weight: "10.9 kg",
            material: "Chromoly Steel",
            description: "Upright urban geometry with rack mounts for reliable daily city commuting.",
            basePrice: 28000
        },
        {
            id: "aurora-g1",
            name: "Aurora G1 All-Road",
            category: "Gravel",
            weight: "9.4 kg",
            material: "Butted Aluminum",
            description: "Wide-clearance gravel platform balanced for tarmac, dirt roads, and bikepacking.",
            basePrice: 39500
        },
        {
            id: "aurora-c2",
            name: "Aurora C2 Metro Lite",
            category: "City",
            weight: "9.8 kg",
            material: "Lightweight Alloy",
            description: "Minimalist belt-ready city frame tuned for low-maintenance urban riding.",
            basePrice: 32500
        },
        {
            id: "aurora-r2",
            name: "Aurora R2 Aero",
            category: "Road",
            weight: "7.4 kg",
            material: "High-Modulus Carbon",
            description: "Wind-tunnel inspired road frame designed for maximum speed and stiffness.",
            basePrice: 56000
        }
    ],

    frameSizes: [
        { name: "Small (49cm)", price: 0 },
        { name: "Medium (54cm)", price: 0 },
        { name: "Large (58cm)", price: 1200 },
        { name: "XL (61cm)", price: 1500 }
    ],

    frameColors: [
        { name: "Obsidian Black", price: 0 },
        { name: "Slate Grey", price: 800 },
        { name: "Chalk White", price: 800 },
        { name: "Brushed Silver", price: 1500 }
    ],

    drivetrains: [
        { name: "Single-Speed Belt", price: 0 },
        { name: "8-Speed Urban", price: 3500 },
        { name: "11-Speed Performance", price: 8500 }
    ],

    wheelsets: [
        { name: "700c Alloy", price: 0 },
        { name: "29\" Trail Alloy", price: 2500 },
        { name: "700c Carbon Aero", price: 14000 }
    ],

    saddles: [
        { name: "Ergonomic Touring", price: 0 },
        { name: "Classic Leather", price: 2200 },
        { name: "Carbon Race", price: 3800 }
    ],

    brakes: [
        { name: "Mechanical Disc", price: 0 },
        { name: "Hydraulic Disc", price: 4500 }
    ],

    accessories: [
        { id: "acc-lights", name: "LED Front & Rear Light Set", price: 1400 },
        { id: "acc-cage", name: "Alloy Bottle Cage", price: 650 },
        { id: "acc-rack", name: "Commuter Rear Rack", price: 2100 },
        { id: "acc-helmet", name: "Monochrome Urban Helmet", price: 2800 }
    ]
});
