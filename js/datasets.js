// --- DEMOGRAPHIC BASE MODELS REGISTRY ---
const baseScenarios = {
    us_2026: {
        id: "us_2026",
        name: "🇺🇸 US (2026)",
        startYear: 2026,
        defaultTFR: 1.84,
        defaultLifeExpectancy: 78.5,
        maxPopScale: 16.0, // Scale limit for D3 X-Axis (Millions per sex)
        cohorts: [
            { age: "0-4",   male: 9.8,  female: 9.4 },
            { age: "5-9",   male: 10.2, female: 9.8 },
            { age: "10-14", male: 10.5, female: 10.1 },
            { age: "15-19", male: 10.8, female: 10.4 },
            { age: "20-24", male: 11.2, female: 10.7 },
            { age: "25-29", male: 11.8, female: 11.3 },
            { age: "30-34", male: 12.1, female: 11.7 },
            { age: "35-39", male: 11.9, female: 11.6 },
            { age: "40-44", male: 11.0, female: 10.8 },
            { age: "45-49", male: 10.2, female: 10.1 },
            { age: "50-54", male: 10.0, female: 10.0 },
            { age: "55-59", male: 10.4, female: 10.6 },
            { age: "60-64", male: 10.8, female: 11.2 },
            { age: "65-69", male: 9.9,  female: 10.6 },
            { age: "70-74", male: 8.2,  female: 9.1 },
            { age: "75-79", male: 6.0,  female: 7.0 },
            { age: "80-84", male: 3.8,  female: 4.8 },
            { age: "85-89", male: 2.1,  female: 3.0 },
            { age: "90-94", male: 0.9,  female: 1.5 },
            { age: "95-99", male: 0.3,  female: 0.6 },
            { age: "100+",  male: 0.1,  female: 0.2 }
        ]
    },
    japan_2026: {
        id: "japan_2026",
        name: "🇯🇵 Japan (2026 - Aging Super-State)",
        startYear: 2026,
        defaultTFR: 1.26,
        defaultLifeExpectancy: 84.6,
        maxPopScale: 5.5,
        cohorts: [
            { age: "0-4",   male: 1.9, female: 1.8 },
            { age: "5-9",   male: 2.2, female: 2.1 },
            { age: "10-14", male: 2.5, female: 2.4 },
            { age: "15-19", male: 2.8, female: 2.7 },
            { age: "20-24", male: 3.1, female: 2.9 },
            { age: "25-29", male: 3.2, female: 3.1 },
            { age: "30-34", male: 3.5, female: 3.4 },
            { age: "35-39", male: 3.8, female: 3.7 },
            { age: "40-44", male: 4.2, female: 4.1 },
            { age: "45-49", male: 4.9, female: 4.8 },
            { age: "50-54", male: 5.1, female: 5.0 },
            { age: "55-59", male: 4.4, female: 4.3 },
            { age: "60-64", male: 3.8, female: 3.9 },
            { age: "65-69", male: 3.9, female: 4.1 },
            { age: "70-74", male: 4.6, female: 5.1 },
            { age: "75-79", male: 3.7, female: 4.5 },
            { age: "80-84", male: 2.6, female: 3.6 },
            { age: "85-89", male: 1.5, female: 2.6 },
            { age: "90-94", male: 0.6, female: 1.4 },
            { age: "95-99", male: 0.1, female: 0.5 },
            { age: "100+",  male: 0.02, female: 0.1 }
        ]
    },
    nigeria_2026: {
        id: "nigeria_2026",
        name: "🇳🇬 Nigeria (2026 - Youth Explosion)",
        startYear: 2026,
        defaultTFR: 5.10,
        defaultLifeExpectancy: 55.2,
        maxPopScale: 20.0,
        cohorts: [
            { age: "0-4",   male: 19.5, female: 18.8 },
            { age: "5-9",   male: 16.8, female: 16.2 },
            { age: "10-14", male: 14.2, female: 13.7 },
            { age: "15-19", male: 11.9, female: 11.5 },
            { age: "20-24", male: 9.8,  female: 9.5 },
            { age: "25-29", male: 8.1,  female: 7.9 },
            { age: "30-34", male: 6.6,  female: 6.5 },
            { age: "35-39", male: 5.4,  female: 5.3 },
            { age: "40-44", male: 4.3,  female: 4.2 },
            { age: "45-49", male: 3.4,  female: 3.4 },
            { age: "50-54", male: 2.7,  female: 2.7 },
            { age: "55-59", male: 2.1,  female: 2.1 },
            { age: "60-64", male: 1.6,  female: 1.6 },
            { age: "65-69", male: 1.1,  female: 1.2 },
            { age: "70-74", male: 0.7,  female: 0.8 },
            { age: "75-79", male: 0.4,  female: 0.5 },
            { age: "80-84", male: 0.2,  female: 0.3 },
            { age: "85-89", male: 0.08, female: 0.12 },
            { age: "90-94", male: 0.02, female: 0.04 },
            { age: "95-99", male: 0.01, female: 0.01 },
            { age: "100+",  male: 0.001, female: 0.002 }
        ]
    },
    germany_2026: {
        id: "germany_2026",
        name: "🇩🇪 Germany (2026 - Top-Heavy Aging)",
        startYear: 2026,
        defaultTFR: 1.46,
        defaultLifeExpectancy: 81.2,
        maxPopScale: 3.5, // Scale limit for D3 X-Axis (Millions per sex)
        cohorts: [
            { age: "0-4",   male: 1.95, female: 1.85 },
            { age: "5-9",   male: 2.05, female: 1.95 },
            { age: "10-14", male: 1.98, female: 1.88 },
            { age: "15-19", male: 2.02, female: 1.90 },
            { age: "20-24", male: 2.25, female: 2.10 },
            { age: "25-29", male: 2.50, female: 2.35 },
            { age: "30-34", male: 2.85, female: 2.70 },
            { age: "35-39", male: 2.80, female: 2.68 },
            { age: "40-44", male: 2.65, female: 2.55 },
            { age: "45-49", male: 2.50, female: 2.45 },
            { age: "50-54", male: 2.85, female: 2.80 },
            { age: "55-59", male: 3.35, female: 3.30 },
            { age: "60-64", male: 3.10, female: 3.15 },
            { age: "65-69", male: 2.55, female: 2.70 },
            { age: "70-74", male: 2.05, female: 2.25 },
            { age: "75-79", male: 1.60, female: 1.85 },
            { age: "80-84", male: 1.25, female: 1.60 },
            { age: "85-89", male: 0.75, female: 1.15 },
            { age: "90-94", male: 0.30, female: 0.60 },
            { age: "95-99", male: 0.08, female: 0.20 },
            { age: "100+",  male: 0.01, female: 0.04 }
        ]
    },
    china_2026: {
        id: "china_2026",
        name: "🇨🇳 China (2026 - Post-Policy Collapse)",
        startYear: 2026,
        defaultTFR: 1.05,
        defaultLifeExpectancy: 78.2,
        maxPopScale: 60.0, // Scale limit for D3 X-Axis (Millions per sex)
        cohorts: [
            { age: "0-4",   male: 23.5, female: 21.0 },
            { age: "5-9",   male: 34.2, female: 30.5 },
            { age: "10-14", male: 42.8, female: 37.9 },
            { age: "15-19", male: 42.1, female: 36.8 },
            { age: "20-24", male: 41.5, female: 36.5 },
            { age: "25-29", male: 44.2, female: 40.8 },
            { age: "30-34", male: 56.8, female: 52.6 },
            { age: "35-39", male: 54.1, female: 50.8 },
            { age: "40-44", male: 47.2, female: 44.5 },
            { age: "45-49", male: 48.0, female: 45.8 },
            { age: "50-54", male: 60.5, female: 58.2 },
            { age: "55-59", male: 57.0, female: 55.4 },
            { age: "60-64", male: 42.1, female: 41.8 },
            { age: "65-69", male: 36.8, female: 37.5 },
            { age: "70-74", male: 29.5, female: 31.0 },
            { age: "75-79", male: 18.2, female: 20.1 },
            { age: "80-84", male: 10.5, female: 12.8 },
            { age: "85-89", male: 4.8,  female: 6.8 },
            { age: "90-94", male: 1.5,  female: 2.6 },
            { age: "95-99", male: 0.3,  female: 0.7 },
            { age: "100+",  male: 0.04, female: 0.12 }
        ]
    },
    us_1865: {
        id: "us_1865",
        name: "🇺🇸 US (1865 - Civil War Era)",
        startYear: 1865,
        defaultTFR: 5.20,
        defaultLifeExpectancy: 40.2,
        maxPopScale: 3.5, // Total population ~35M
        cohorts: [
            { age: "0-4",   male: 2.70, female: 2.65 },
            { age: "5-9",   male: 2.30, female: 2.25 },
            { age: "10-14", male: 1.95, female: 1.90 },
            { age: "15-19", male: 1.70, female: 1.72 },
            { age: "20-24", male: 1.35, female: 1.55 }, // Civil War male casualties notch
            { age: "25-29", male: 1.15, female: 1.30 },
            { age: "30-34", male: 1.00, female: 1.08 },
            { age: "35-39", male: 0.85, female: 0.88 },
            { age: "40-44", male: 0.70, female: 0.72 },
            { age: "45-49", male: 0.58, female: 0.59 },
            { age: "50-54", male: 0.48, female: 0.48 },
            { age: "55-59", male: 0.38, female: 0.38 },
            { age: "60-64", male: 0.28, female: 0.29 },
            { age: "65-69", male: 0.18, female: 0.19 },
            { age: "70-74", male: 0.10, female: 0.11 },
            { age: "75-79", male: 0.05, female: 0.06 },
            { age: "80-84", male: 0.02, female: 0.03 },
            { age: "85-89", male: 0.01, female: 0.01 },
            { age: "90-94", male: 0.002, female: 0.003 },
            { age: "95-99", male: 0.0005, female: 0.0008 },
            { age: "100+",  male: 0.0001, female: 0.0001 }
        ],
        timeline: {
            1865: { tfr: 5.20, lifeExpectancy: 40.2 },
            1870: { tfr: 4.85, lifeExpectancy: 43.5 },
            1880: { tfr: 4.45, lifeExpectancy: 46.0 },
            1890: { tfr: 4.12, lifeExpectancy: 47.3 },
            1900: { tfr: 3.85, lifeExpectancy: 48.3 },
            1910: { tfr: 3.56, lifeExpectancy: 52.1 },
            1920: { tfr: 3.17, lifeExpectancy: 54.1 }
        }
    },
    us_1900: {
        id: "us_1900",
        name: "🇺🇸 US (1900 - Turn of the Century)",
        startYear: 1900,
        defaultTFR: 3.85,
        defaultLifeExpectancy: 47.3,
        maxPopScale: 6.0, // Total population ~76M
        cohorts: [
            { age: "0-4",   male: 4.65, female: 4.55 },
            { age: "5-9",   male: 4.10, female: 4.02 },
            { age: "10-14", male: 3.65, female: 3.58 },
            { age: "15-19", male: 3.40, female: 3.38 },
            { age: "20-24", male: 3.30, female: 3.25 }, // Heavy immigration boost
            { age: "25-29", male: 3.00, female: 2.85 },
            { age: "30-34", male: 2.60, female: 2.42 },
            { age: "35-39", male: 2.25, female: 2.08 },
            { age: "40-44", male: 1.88, female: 1.72 },
            { age: "45-49", male: 1.55, female: 1.42 },
            { age: "50-54", male: 1.30, female: 1.20 },
            { age: "55-59", male: 0.98, female: 0.92 },
            { age: "60-64", male: 0.80, female: 0.78 },
            { age: "65-69", male: 0.55, female: 0.54 },
            { age: "70-74", male: 0.35, female: 0.36 },
            { age: "75-79", male: 0.18, female: 0.20 },
            { age: "80-84", male: 0.08, female: 0.09 },
            { age: "85-89", male: 0.02, female: 0.03 },
            { age: "90-94", male: 0.005, female: 0.007 },
            { age: "95-99", male: 0.001, female: 0.0015 },
            { age: "100+",  male: 0.0002, female: 0.0003 }
        ],
        timeline: {
            1900: { tfr: 3.85, lifeExpectancy: 47.3 },
            1910: { tfr: 3.56, lifeExpectancy: 52.1 },
            1918: { tfr: 3.30, lifeExpectancy: 39.1 }, // Spanish Flu Pandemic dip
            1920: { tfr: 3.17, lifeExpectancy: 54.1 },
            1930: { tfr: 2.53, lifeExpectancy: 59.7 }, // Great Depression drop
            1936: { tfr: 2.15, lifeExpectancy: 61.4 },
            1945: { tfr: 2.42, lifeExpectancy: 65.9 },
            1957: { tfr: 3.68, lifeExpectancy: 69.5 }, // Peak Baby Boom
            1976: { tfr: 1.74, lifeExpectancy: 72.9 }, // Baby Bust
            2000: { tfr: 2.06, lifeExpectancy: 76.8 },
            2026: { tfr: 1.62, lifeExpectancy: 78.5 }
        }
    },
    us_1945: {
        id: "us_1945",
        name: "🇺🇸 US (1945 - End of WWII)",
        startYear: 1945,
        defaultTFR: 2.42,
        defaultLifeExpectancy: 65.9,
        maxPopScale: 7.0, // Total population ~140M
        cohorts: [
            { age: "0-4",   male: 6.60, female: 6.30 }, // Early WWII birth uptick
            { age: "5-9",   male: 5.30, female: 5.10 }, // Depression-era birth trough
            { age: "10-14", male: 5.80, female: 5.60 },
            { age: "15-19", male: 6.20, female: 6.10 },
            { age: "20-24", male: 5.80, female: 5.95 },
            { age: "25-29", male: 5.40, female: 5.55 },
            { age: "30-34", male: 5.10, female: 5.25 },
            { age: "35-39", male: 4.70, female: 4.80 },
            { age: "40-44", male: 4.20, female: 4.25 },
            { age: "45-49", male: 3.70, female: 3.70 },
            { age: "50-54", male: 3.30, female: 3.25 },
            { age: "55-59", male: 2.85, female: 2.80 },
            { age: "60-64", male: 2.35, female: 2.35 },
            { age: "65-69", male: 1.85, female: 1.90 },
            { age: "70-74", male: 1.30, female: 1.40 },
            { age: "75-79", male: 0.80, female: 0.90 },
            { age: "80-84", male: 0.40, female: 0.48 },
            { age: "85-89", male: 0.15, female: 0.20 },
            { age: "90-94", male: 0.04, female: 0.06 },
            { age: "95-99", male: 0.008, female: 0.012 },
            { age: "100+",  male: 0.001, female: 0.002 }
        ],
        timeline: {
            1945: { tfr: 2.42, lifeExpectancy: 65.9 },
            1950: { tfr: 3.09, lifeExpectancy: 68.2 },
            1957: { tfr: 3.68, lifeExpectancy: 69.5 }, // Peak Baby Boom
            1965: { tfr: 2.91, lifeExpectancy: 70.2 },
            1976: { tfr: 1.74, lifeExpectancy: 72.9 }, // Baby Bust trough
            2000: { tfr: 2.06, lifeExpectancy: 76.8 }
        }
    },
    russia_1918: {
        id: "russia_1918",
        name: "🇷🇺 Russia (1918 - WWI & Revolution)",
        startYear: 1918,
        defaultTFR: 6.80,
        defaultLifeExpectancy: 32.5,
        maxPopScale: 8.0, // Russian Empire / early Soviet (~90M region)
        cohorts: [
            { age: "0-4",   male: 7.10, female: 6.95 },
            { age: "5-9",   male: 6.00, female: 5.90 },
            { age: "10-14", male: 5.10, female: 5.05 },
            { age: "15-19", male: 4.10, female: 4.25 },
            { age: "20-24", male: 2.80, female: 3.60 }, // Massive WWI male losses
            { age: "25-29", male: 2.30, female: 3.10 },
            { age: "30-34", male: 2.00, female: 2.50 },
            { age: "35-39", male: 1.70, female: 2.05 },
            { age: "40-44", male: 1.35, female: 1.60 },
            { age: "45-49", male: 1.10, female: 1.25 },
            { age: "50-54", male: 0.85, female: 0.95 },
            { age: "55-59", male: 0.62, female: 0.70 },
            { age: "60-64", male: 0.42, female: 0.48 },
            { age: "65-69", male: 0.25, female: 0.30 },
            { age: "70-74", male: 0.12, female: 0.15 },
            { age: "75-79", male: 0.05, female: 0.07 },
            { age: "80-84", male: 0.015, female: 0.025 },
            { age: "85-89", male: 0.004, female: 0.007 },
            { age: "90-94", male: 0.001, female: 0.002 },
            { age: "95-99", male: 0.0002, female: 0.0004 },
            { age: "100+",  male: 0.00005, female: 0.0001 }
        ],
        timeline: {
            1918: { tfr: 6.80, lifeExpectancy: 32.5 },
            1922: { tfr: 6.50, lifeExpectancy: 34.0 }, // Russian Civil War end
            1933: { tfr: 4.80, lifeExpectancy: 20.5 }, // Soviet Famine crash
            1940: { tfr: 4.25, lifeExpectancy: 44.0 },
            1943: { tfr: 2.10, lifeExpectancy: 23.0 }, // WWII peak casualties
            1950: { tfr: 2.85, lifeExpectancy: 60.5 }, // Post-war rebound
            1965: { tfr: 2.14, lifeExpectancy: 68.5 },
            1991: { tfr: 1.73, lifeExpectancy: 68.2 }, // Fall of Soviet Union
            1999: { tfr: 1.16, lifeExpectancy: 64.8 }, // 90s Economic crisis trough
            2015: { tfr: 1.78, lifeExpectancy: 71.4 },
            2026: { tfr: 1.42, lifeExpectancy: 73.1 }
        }
    },
    france_1945: {
        id: "france_1945",
        name: "🇫🇷 France (1945 - Post-WWII Void)",
        startYear: 1945,
        defaultTFR: 2.15,
        defaultLifeExpectancy: 61.5,
        maxPopScale: 2.5, // Total population ~40M
        cohorts: [
            { age: "0-4",   male: 1.38, female: 1.32 }, // WWII birth drop
            { age: "5-9",   male: 1.45, female: 1.40 },
            { age: "10-14", male: 1.52, female: 1.48 },
            { age: "15-19", male: 1.60, female: 1.58 },
            { age: "20-24", male: 1.25, female: 1.42 }, // WWII casualties & POWs
            { age: "25-29", male: 1.30, female: 1.48 },
            { age: "30-34", male: 1.45, female: 1.55 },
            { age: "35-39", male: 1.50, female: 1.58 },
            { age: "40-44", male: 1.40, female: 1.48 },
            { age: "45-49", male: 1.05, female: 1.35 }, // Severe WWI hollow cohort (born 1915-1919)
            { age: "50-54", male: 0.85, female: 1.22 }, // WWI male casualties notch
            { age: "55-59", male: 0.80, female: 1.10 },
            { age: "60-64", male: 0.72, female: 0.98 },
            { age: "65-69", male: 0.58, female: 0.82 },
            { age: "70-74", male: 0.40, female: 0.60 },
            { age: "75-79", male: 0.22, female: 0.38 },
            { age: "80-84", male: 0.10, female: 0.20 },
            { age: "85-89", male: 0.03, female: 0.08 },
            { age: "90-94", male: 0.008, female: 0.022 },
            { age: "95-99", male: 0.001, female: 0.004 },
            { age: "100+",  male: 0.0002, female: 0.0008 }
        ],
        timeline: {
            1945: { tfr: 2.15, lifeExpectancy: 61.5 },
            1950: { tfr: 2.93, lifeExpectancy: 66.4 }, // French "Trente Glorieuses" Baby Boom
            1965: { tfr: 2.84, lifeExpectancy: 71.2 },
            1975: { tfr: 1.93, lifeExpectancy: 73.0 },
            1994: { tfr: 1.66, lifeExpectancy: 77.9 }, // TFR low point
            2010: { tfr: 2.03, lifeExpectancy: 81.8 }, // Pro-natalist policies recovery
            2026: { tfr: 1.68, lifeExpectancy: 83.2 }
        }
    },
    china_1949: {
        id: "china_1949",
        name: "🇨🇳 China (1949 - PR China Founding)",
        startYear: 1949,
        defaultTFR: 6.00,
        defaultLifeExpectancy: 35.0,
        maxPopScale: 35.0, // Total population ~540M
        cohorts: [
            { age: "0-4",   male: 34.5, female: 32.8 },
            { age: "5-9",   male: 29.8, female: 28.2 },
            { age: "10-14", male: 26.0, female: 24.5 },
            { age: "15-19", male: 23.2, female: 22.0 },
            { age: "20-24", male: 20.5, female: 19.8 },
            { age: "25-29", male: 18.2, female: 17.5 },
            { age: "30-34", male: 16.0, female: 15.2 },
            { age: "35-39", male: 14.0, female: 13.2 },
            { age: "40-44", male: 12.0, female: 11.2 },
            { age: "45-49", male: 10.1, female: 9.3 },
            { age: "50-54", male: 8.2,  female: 7.5 },
            { age: "55-59", male: 6.5,  female: 5.8 },
            { age: "60-64", male: 4.8,  female: 4.2 },
            { age: "65-69", male: 3.2,  female: 2.8 },
            { age: "70-74", male: 1.8,  female: 1.6 },
            { age: "75-79", male: 0.8,  female: 0.8 },
            { age: "80-84", male: 0.3,  female: 0.3 },
            { age: "85-89", male: 0.08, female: 0.09 },
            { age: "90-94", male: 0.015, female: 0.02 },
            { age: "95-99", male: 0.002, female: 0.003 },
            { age: "100+",  male: 0.0003, female: 0.0005 }
        ],
        timeline: {
            1949: { tfr: 6.00, lifeExpectancy: 35.0 },
            1955: { tfr: 6.26, lifeExpectancy: 46.0 },
            1961: { tfr: 3.28, lifeExpectancy: 30.2 }, // Great Leap Forward / Famine
            1965: { tfr: 6.08, lifeExpectancy: 53.5 }, // Massive post-famine rebound
            1979: { tfr: 2.75, lifeExpectancy: 65.8 }, // One-Child Policy introduced
            1990: { tfr: 2.31, lifeExpectancy: 69.3 },
            2000: { tfr: 1.45, lifeExpectancy: 72.0 },
            2020: { tfr: 1.28, lifeExpectancy: 77.9 },
            2026: { tfr: 1.05, lifeExpectancy: 78.2 }
        }
    }
};