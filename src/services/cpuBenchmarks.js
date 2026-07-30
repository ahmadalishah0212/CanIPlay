const cpuBenchmarks = {

    // Intel 12th Gen

    "Intel Core i3-12100F": 14500,
    "Intel Core i5-12400": 19300,
    "Intel Core i5-12400F": 19400,
    "Intel Core i5-12500": 20100,
    "Intel Core i5-12600": 23600,
    "Intel Core i5-12600K": 27400,
    "Intel Core i7-12700": 31100,
    "Intel Core i7-12700F": 30900,
    "Intel Core i7-12700K": 34600,
    "Intel Core i9-12900": 39700,
    "Intel Core i9-12900K": 41200,

    // Intel 13th Gen

    "Intel Core i5-13400": 25400,
    "Intel Core i5-13400F": 25300,
    "Intel Core i5-13500": 31300,
    "Intel Core i5-13600K": 38400,
    "Intel Core i7-13700": 42200,
    "Intel Core i7-13700K": 46300,
    "Intel Core i9-13900": 55300,
    "Intel Core i9-13900K": 59800,

    // Intel 14th Gen

    "Intel Core i5-14400": 26500,
    "Intel Core i5-14400F": 26400,
    "Intel Core i5-14600K": 39800,
    "Intel Core i7-14700": 48800,
    "Intel Core i7-14700K": 53700,
    "Intel Core i9-14900": 59400,
    "Intel Core i9-14900K": 62800,

    // Intel 11th Gen

    "Intel Core i3-11100": 9300,
    "Intel Core i5-11400": 17100,
    "Intel Core i5-11400F": 17000,
    "Intel Core i5-11600K": 20100,
    "Intel Core i7-11700": 24700,
    "Intel Core i7-11700K": 25300,
    "Intel Core i9-11900": 25100,
    "Intel Core i9-11900K": 25700,

    // Intel 10th Gen

    "Intel Core i3-10100": 9000,
    "Intel Core i3-10300": 9700,
    "Intel Core i5-10400": 12300,
    "Intel Core i5-10400F": 12400,
    "Intel Core i5-10600K": 14500,
    "Intel Core i7-10700": 17000,
    "Intel Core i7-10700K": 19100,
    "Intel Core i9-10900": 21500,
    "Intel Core i9-10900K": 24200,

    // Intel 9th Gen

    "Intel Core i3-9100F": 6800,
    "Intel Core i5-9400": 9400,
    "Intel Core i5-9400F": 9500,
    "Intel Core i5-9600K": 11100,
    "Intel Core i7-9700": 13500,
    "Intel Core i7-9700K": 14900,
    "Intel Core i9-9900": 18200,
    "Intel Core i9-9900K": 20100,

    // Intel 8th Gen

    "Intel Core i3-8100": 6200,
    "Intel Core i5-8400": 9300,
    "Intel Core i5-8600K": 10400,
    "Intel Core i7-8700": 15400,
    "Intel Core i7-8700K": 16000,

    // AMD Ryzen 7000

    "AMD Ryzen 5 7500F": 28300,
    "AMD Ryzen 5 7600": 28600,
    "AMD Ryzen 5 7600X": 29900,
    "AMD Ryzen 7 7700": 35700,
    "AMD Ryzen 7 7700X": 36600,
    "AMD Ryzen 7 7800X3D": 34300,
    "AMD Ryzen 9 7900": 47000,
    "AMD Ryzen 9 7900X": 51400,
    "AMD Ryzen 9 7950X": 63700,

    // AMD Ryzen 5000

    "AMD Ryzen 5 5500": 19500,
    "AMD Ryzen 5 5600": 22000,
    "AMD Ryzen 5 5600X": 22000,
    "AMD Ryzen 7 5700X": 26700,
    "AMD Ryzen 7 5800X": 28200,
    "AMD Ryzen 7 5800X3D": 28600,
    "AMD Ryzen 9 5900X": 39200,
    "AMD Ryzen 9 5950X": 46000,

    // AMD Ryzen 3000

    "AMD Ryzen 3 3100": 11700,
    "AMD Ryzen 3 3300X": 12100,
    "AMD Ryzen 5 3600": 17800,
    "AMD Ryzen 5 3600X": 18300,
    "AMD Ryzen 5 3600XT": 18600,
    "AMD Ryzen 7 3700X": 22800,
    "AMD Ryzen 7 3800X": 23400,
    "AMD Ryzen 9 3900X": 32700,
    "AMD Ryzen 9 3950X": 39400,

    // AMD Ryzen 2000

    "AMD Ryzen 3 2200G": 5300,
    "AMD Ryzen 5 2400G": 8700,
    "AMD Ryzen 5 2600": 13500,
    "AMD Ryzen 5 2600X": 14300,
    "AMD Ryzen 7 2700": 15600,
    "AMD Ryzen 7 2700X": 17300,

    // AMD Ryzen 1000

    "AMD Ryzen 3 1200": 4700,
    "AMD Ryzen 5 1400": 7700,
    "AMD Ryzen 5 1500X": 8700,
    "AMD Ryzen 5 1600": 12300,
    "AMD Ryzen 5 1600AF": 13500,
    "AMD Ryzen 7 1700": 15400,
    "AMD Ryzen 7 1700X": 15800,
    "AMD Ryzen 7 1800X": 16300,

    // Intel 7th Generation

    "Intel Core i3-7100": 5600,
    "Intel Core i3-7300": 6100,
    "Intel Core i5-7400": 7300,
    "Intel Core i5-7500": 8000,
    "Intel Core i5-7600": 8800,
    "Intel Core i5-7600K": 9300,
    "Intel Core i7-7700": 10800,
    "Intel Core i7-7700K": 12100,

    // Intel 6th Generation

    "Intel Core i3-6100": 4300,
    "Intel Core i3-6320": 4800,
    "Intel Core i5-6400": 5500,
    "Intel Core i5-6500": 6100,
    "Intel Core i5-6600": 6900,
    "Intel Core i5-6600K": 7800,
    "Intel Core i7-6700": 10000,
    "Intel Core i7-6700K": 11200,

    // Intel 5th Generation

    "Intel Core i5-5675C": 7200,
    "Intel Core i7-5775C": 9800,

    // Intel 4th Generation

    "Intel Core i3-4130": 3500,
    "Intel Core i3-4150": 3700,
    "Intel Core i3-4170": 3900,
    "Intel Core i5-4430": 5100,
    "Intel Core i5-4460": 5400,
    "Intel Core i5-4570": 6100,
    "Intel Core i5-4590": 6500,
    "Intel Core i5-4670": 7000,
    "Intel Core i5-4690": 7300,
    "Intel Core i5-4690K": 8100,
    "Intel Core i7-4770": 9800,
    "Intel Core i7-4770K": 10300,
    "Intel Core i7-4790": 10900,
    "Intel Core i7-4790K": 11200,

    // Intel Xeon (Popular Gaming Used CPUs)

    "Intel Xeon E3-1230 V2": 7900,
    "Intel Xeon E3-1231 V3": 9700,
    "Intel Xeon E3-1240 V3": 10000,
    "Intel Xeon E3-1270 V3": 10500,
    "Intel Xeon E5-1620 V3": 9600,
    "Intel Xeon E5-1650 V2": 11400,
    "Intel Xeon E5-1650 V3": 13600,
    "Intel Xeon E5-2670": 12200,
    "Intel Xeon E5-2680 V2": 15800,
    "Intel Xeon E5-2690 V2": 17500,

    // AMD Ryzen 8000 Series

    "AMD Ryzen 5 8500G": 25700,
    "AMD Ryzen 5 8600G": 28800,
    "AMD Ryzen 7 8700G": 35200,

    // AMD Ryzen 4000 Series

    "AMD Ryzen 3 4100": 10200,
    "AMD Ryzen 5 4500": 16100,
    "AMD Ryzen 5 4600G": 17000,
    "AMD Ryzen 5 4600H": 16500,
    "AMD Ryzen 5 4600U": 11000,
    "AMD Ryzen 7 4700G": 20900,
    "AMD Ryzen 7 4700U": 13500,
    "AMD Ryzen 7 4800H": 22300,
    "AMD Ryzen 7 4800U": 18000,

    // AMD Ryzen Mobile 5000

    "AMD Ryzen 5 5500U": 13300,
    "AMD Ryzen 5 5600H": 20100,
    "AMD Ryzen 5 5600U": 15100,
    "AMD Ryzen 7 5700U": 15800,
    "AMD Ryzen 7 5800H": 22300,
    "AMD Ryzen 7 5800U": 18200,
    "AMD Ryzen 9 5900HS": 23900,
    "AMD Ryzen 9 5900HX": 24300,

    // AMD Ryzen Mobile 6000

    "AMD Ryzen 5 6600H": 22400,
    "AMD Ryzen 5 6600U": 17100,
    "AMD Ryzen 7 6800H": 25500,
    "AMD Ryzen 7 6800HS": 25100,
    "AMD Ryzen 7 6800U": 20200,
    "AMD Ryzen 9 6900HS": 25700,
    "AMD Ryzen 9 6900HX": 26500,

    // AMD FX Series

    "AMD FX-4300": 3600,
    "AMD FX-6300": 6400,
    "AMD FX-6350": 6700,
    "AMD FX-8300": 7600,
    "AMD FX-8320": 8000,
    "AMD FX-8350": 9000,
    "AMD FX-8370": 9300,
    "AMD FX-9370": 9800,
    "AMD FX-9590": 10100,

    // AMD A-Series APUs

    "AMD A8-7600": 3000,
    "AMD A10-6800K": 3400,
    "AMD A10-7850K": 3700,
    "AMD A10-7870K": 4000,
    "AMD A12-9800": 4300,

    // Intel Pentium Gold

    "Intel Pentium Gold G5400": 3700,
    "Intel Pentium Gold G5420": 3900,
    "Intel Pentium Gold G6400": 4200,
    "Intel Pentium Gold G6500": 4500,
    "Intel Pentium Gold G6600": 4800,

    // Intel Pentium Anniversary

    "Intel Pentium G3258": 3400,
    "Intel Pentium G4560": 5100,
    "Intel Pentium G4600": 5400,

    // Intel Celeron

    "Intel Celeron G4900": 2200,
    "Intel Celeron G4930": 2400,
    "Intel Celeron G5900": 2700,
    "Intel Celeron G6900": 3500,

    // Intel Core Ultra

    "Intel Core Ultra 5 125H": 27900,
    "Intel Core Ultra 7 155H": 33700,
    "Intel Core Ultra 9 185H": 36000,

    // AMD Threadripper

    "AMD Ryzen Threadripper 1900X": 16200,
    "AMD Ryzen Threadripper 1920X": 24200,
    "AMD Ryzen Threadripper 1950X": 30500,
    "AMD Ryzen Threadripper 2920X": 29000,
    "AMD Ryzen Threadripper 2950X": 39000,
    "AMD Ryzen Threadripper 3960X": 56000,
    "AMD Ryzen Threadripper 3970X": 64000,
    "AMD Ryzen Threadripper 3990X": 81000,

    // =========================
    // AMD Ryzen 9000 Series
    // =========================

    "AMD Ryzen 5 9600X": 31500,
    "AMD Ryzen 7 9700X": 38800,
    "AMD Ryzen 7 9800X3D": 40500,
    "AMD Ryzen 9 9900X": 56200,
    "AMD Ryzen 9 9950X": 66500,

    // =========================
    // AMD Ryzen 8000 Mobile
    // =========================

    "AMD Ryzen 5 8640HS": 25200,
    "AMD Ryzen 7 8840HS": 31500,
    "AMD Ryzen 9 8945HS": 34000,

    // =========================
    // AMD Ryzen AI 300 Series
    // =========================

    "AMD Ryzen AI 9 HX 365": 39200,
    "AMD Ryzen AI 9 HX 370": 43800,

    // =========================
    // AMD Ryzen X3D Models
    // =========================

    "AMD Ryzen 5 5600X3D": 22000,
    "AMD Ryzen 9 7900X3D": 48200,
    "AMD Ryzen 9 7950X3D": 62000,
    "AMD Ryzen 9 9900X3D": 54800,
    "AMD Ryzen 9 9950X3D": 66800,

    // =========================
    // Intel Core Ultra Desktop (Series 2)
    // =========================

    "Intel Core Ultra 5 225": 25500,
    "Intel Core Ultra 5 225F": 25300,
    "Intel Core Ultra 5 235": 28200,
    "Intel Core Ultra 5 235F": 28100,
    "Intel Core Ultra 5 245K": 38200,
    "Intel Core Ultra 5 245KF": 38100,

    "Intel Core Ultra 7 265": 44500,
    "Intel Core Ultra 7 265F": 44400,
    "Intel Core Ultra 7 265K": 51500,
    "Intel Core Ultra 7 265KF": 51400,

    "Intel Core Ultra 9 285": 57500,
    "Intel Core Ultra 9 285K": 64500,

    // =========================
    // Intel Core Ultra Mobile
    // =========================

    "Intel Core Ultra 5 225H": 27500,
    "Intel Core Ultra 5 235H": 29200,
    "Intel Core Ultra 7 255H": 34000,
    "Intel Core Ultra 7 265H": 36000,
    "Intel Core Ultra 9 285H": 39500,

    // =========================
    // Intel HX Laptop CPUs
    // =========================

    "Intel Core i5-13450HX": 22800,
    "Intel Core i5-13500HX": 29800,
    "Intel Core i5-14500HX": 31200,
    "Intel Core i7-13650HX": 33500,
    "Intel Core i7-13700HX": 37200,
    "Intel Core i7-14650HX": 39500,
    "Intel Core i7-14700HX": 43200,
    "Intel Core i9-13900HX": 44500,
    "Intel Core i9-14900HX": 47500,

    // =========================
    // Intel 12th Gen HX
    // =========================

    "Intel Core i5-12450HX": 20100,
    "Intel Core i7-12650HX": 28700,
    "Intel Core i7-12800HX": 35500,
    "Intel Core i9-12900HX": 38700,

    // =========================
    // Intel Mobile P/U Series
    // =========================

    "Intel Core i5-1235U": 13400,
    "Intel Core i7-1255U": 16900,
    "Intel Core i5-1335U": 15100,
    "Intel Core i7-1355U": 18300,
    "Intel Core i5-1340P": 19600,
    "Intel Core i7-1360P": 22400,
    "Intel Core i5-1440P": 21200,
    "Intel Core i7-1460P": 24300,

    // =========================
    // AMD Ryzen Mobile 7000
    // =========================

    "AMD Ryzen 5 7530U": 15000,
    "AMD Ryzen 5 7540U": 21200,
    "AMD Ryzen 5 7640HS": 27300,
    "AMD Ryzen 5 7640U": 24800,
    "AMD Ryzen 7 7730U": 18200,
    "AMD Ryzen 7 7735HS": 26200,
    "AMD Ryzen 7 7735U": 21500,
    "AMD Ryzen 7 7745HX": 35700,
    "AMD Ryzen 7 7840HS": 31800,
    "AMD Ryzen 7 7840U": 29600,
    "AMD Ryzen 9 7845HX": 46500,
    "AMD Ryzen 9 7940HS": 34000,
    "AMD Ryzen 9 7945HX": 61000,

    // =========================
    // Intel Xeon W
    // =========================

    "Intel Xeon W-2123": 11600,
    "Intel Xeon W-2135": 16500,
    "Intel Xeon W-2145": 20500,
    "Intel Xeon W-2155": 25500,
    "Intel Xeon W-2175": 28800,
    "Intel Xeon W-2245": 22500,
    "Intel Xeon W-2255": 29500,
    "Intel Xeon W-2265": 34800,
    "Intel Xeon W-2295": 45200,

    // =========================
    // AMD Threadripper PRO
    // =========================

    "AMD Ryzen Threadripper PRO 3945WX": 42500,
    "AMD Ryzen Threadripper PRO 3955WX": 53000,
    "AMD Ryzen Threadripper PRO 3975WX": 69000,
    "AMD Ryzen Threadripper PRO 3995WX": 97000,
    "AMD Ryzen Threadripper PRO 5945WX": 52000,
    "AMD Ryzen Threadripper PRO 5955WX": 66000,
    "AMD Ryzen Threadripper PRO 5975WX": 86000,
    "AMD Ryzen Threadripper PRO 5995WX": 112000,
    // =========================
    // Intel 13th Gen Mobile
    // =========================

    "Intel Core i5-1334U": 12800,
    "Intel Core i5-1335U": 15100,
    "Intel Core i5-1340P": 19700,
    "Intel Core i5-13420H": 18400,
    "Intel Core i5-13450HX": 22900,
    "Intel Core i5-13500H": 21200,
    "Intel Core i5-13505H": 21400,
    "Intel Core i5-1350P": 21900,
    "Intel Core i5-13600H": 25200,
    "Intel Core i5-13620H": 27100,
    "Intel Core i5-13650HX": 31500,

    "Intel Core i7-1355U": 18300,
    "Intel Core i7-1360P": 22600,
    "Intel Core i7-13620H": 26500,
    "Intel Core i7-13650HX": 33600,
    "Intel Core i7-13700H": 30700,
    "Intel Core i7-13705H": 30900,
    "Intel Core i7-1370P": 24700,
    "Intel Core i7-13700HX": 37500,

    "Intel Core i9-13900H": 33800,
    "Intel Core i9-13905H": 34000,
    "Intel Core i9-13950HX": 46300,
    "Intel Core i9-13980HX": 49900,

    // =========================
    // Intel 14th Gen Mobile
    // =========================

    "Intel Core i5-14450HX": 32100,
    "Intel Core i5-14500HX": 31400,
    "Intel Core i5-14500H": 22000,

    "Intel Core i7-14650HX": 39800,
    "Intel Core i7-14650H": 32300,
    "Intel Core i7-14700HX": 43300,
    "Intel Core i7-14700H": 33800,

    "Intel Core i9-14900HX": 47500,
    "Intel Core i9-14900HK": 47200,

    // =========================
    // Intel 12th Gen Mobile
    // =========================

    "Intel Core i5-1235U": 13500,
    "Intel Core i5-1240P": 17200,
    "Intel Core i5-12450H": 16600,
    "Intel Core i5-12450HX": 20400,
    "Intel Core i5-12500H": 20100,
    "Intel Core i5-12600H": 23500,

    "Intel Core i7-1255U": 16800,
    "Intel Core i7-1260P": 18700,
    "Intel Core i7-12650H": 23300,
    "Intel Core i7-12650HX": 28900,
    "Intel Core i7-12700H": 27000,
    "Intel Core i7-12800H": 30000,
    "Intel Core i7-12800HX": 35700,

    "Intel Core i9-12900H": 29600,
    "Intel Core i9-12900HK": 30500,
    "Intel Core i9-12900HX": 38900,

    // =========================
    // AMD Ryzen 7000 Mobile
    // =========================

    "AMD Ryzen 5 7535HS": 22200,
    "AMD Ryzen 5 7535U": 17700,
    "AMD Ryzen 5 7540HS": 24800,
    "AMD Ryzen 5 7540U": 21500,
    "AMD Ryzen 5 7640HS": 27400,
    "AMD Ryzen 5 7640U": 24900,

    "AMD Ryzen 7 7730U": 18200,
    "AMD Ryzen 7 7735HS": 26200,
    "AMD Ryzen 7 7735U": 21500,
    "AMD Ryzen 7 7745HX": 35900,
    "AMD Ryzen 7 7840HS": 31900,
    "AMD Ryzen 7 7840U": 29500,
    "AMD Ryzen 7 7845HX": 46800,

    "AMD Ryzen 9 7845HX": 46800,
    "AMD Ryzen 9 7940HS": 34100,
    "AMD Ryzen 9 7940HX": 52500,
    "AMD Ryzen 9 7945HX": 61200,

    // =========================
    // AMD Ryzen 8000 Mobile
    // =========================

    "AMD Ryzen 5 8540U": 20500,
    "AMD Ryzen 5 8540HS": 23600,
    "AMD Ryzen 5 8640HS": 25200,
    "AMD Ryzen 5 8645HS": 25700,

    "AMD Ryzen 7 8840HS": 31600,
    "AMD Ryzen 7 8845HS": 32200,

    "AMD Ryzen 9 8945HS": 34200,

    // =========================
    // AMD Ryzen AI
    // =========================

    "AMD Ryzen AI 9 HX 365": 39300,
    "AMD Ryzen AI 9 HX 370": 44000,

    // =========================
    // Intel Core Ultra Mobile
    // =========================

    "Intel Core Ultra 5 125U": 15500,
    "Intel Core Ultra 5 125H": 27900,
    "Intel Core Ultra 5 135H": 30000,

    "Intel Core Ultra 7 155H": 33800,
    "Intel Core Ultra 7 165H": 35600,

    "Intel Core Ultra 9 185H": 36100,

    // Intel Core 2 Series

    "Intel Core 2 Duo E6600": 1650,
    "Intel Core 2 Duo E6700": 1800,
    "Intel Core 2 Duo E6750": 1900,
    "Intel Core 2 Duo E6850": 2050,
    "Intel Core 2 Duo E7200": 1900,
    "Intel Core 2 Duo E7300": 2050,
    "Intel Core 2 Duo E7400": 2150,
    "Intel Core 2 Duo E7500": 2250,
    "Intel Core 2 Duo E7600": 2400,
    "Intel Core 2 Duo E8200": 2450,
    "Intel Core 2 Duo E8400": 3000,
    "Intel Core 2 Duo E8500": 3200,
    "Intel Core 2 Duo E8600": 3350,

    "Intel Core 2 Quad Q6600": 2960,
    "Intel Core 2 Quad Q6700": 3150,
    "Intel Core 2 Quad Q8200": 3200,
    "Intel Core 2 Quad Q8300": 3450,
    "Intel Core 2 Quad Q8400": 3650,
    "Intel Core 2 Quad Q9300": 3950,
    "Intel Core 2 Quad Q9400": 4200,
    "Intel Core 2 Quad Q9450": 4450,
    "Intel Core 2 Quad Q9500": 4300,
    "Intel Core 2 Quad Q9550": 5000,
    "Intel Core 2 Quad Q9650": 5300,

    // Intel 1st Generation Core

    "Intel Core i3-530": 2550,
    "Intel Core i3-540": 2700,
    "Intel Core i3-550": 2850,

    "Intel Core i5-650": 3550,
    "Intel Core i5-660": 3700,
    "Intel Core i5-661": 3720,
    "Intel Core i5-670": 3900,
    "Intel Core i5-680": 4050,

    "Intel Core i5-750": 4120,
    "Intel Core i5-760": 4450,

    "Intel Core i7-860": 5550,
    "Intel Core i7-870": 5700,
    "Intel Core i7-875K": 5900,

    "Intel Core i7-920": 5400,
    "Intel Core i7-930": 5550,
    "Intel Core i7-950": 5950,
    "Intel Core i7-960": 6100,
    "Intel Core i7-970": 7450,
    "Intel Core i7-975": 7600,
    "Intel Core i7-980X": 8700,

    // Intel 2nd Generation (Sandy Bridge)

    "Intel Core i3-2100": 3700,
    "Intel Core i3-2120": 3900,
    "Intel Core i3-2130": 4050,

    "Intel Core i5-2300": 5050,
    "Intel Core i5-2310": 5150,
    "Intel Core i5-2320": 5250,
    "Intel Core i5-2380P": 5450,
    "Intel Core i5-2400": 5600,
    "Intel Core i5-2450P": 5750,
    "Intel Core i5-2500": 6450,
    "Intel Core i5-2500K": 6600,

    "Intel Core i7-2600": 8200,
    "Intel Core i7-2600K": 8500,
    "Intel Core i7-2700K": 9000,
    // Intel Core 2 Series

    "Intel Core 2 Duo E6600": 1500,
    "Intel Core 2 Duo E6700": 1650,
    "Intel Core 2 Duo E6750": 1780,
    "Intel Core 2 Duo E6850": 2050,
    "Intel Core 2 Duo E7200": 1780,
    "Intel Core 2 Duo E7300": 1880,
    "Intel Core 2 Duo E7400": 1980,
    "Intel Core 2 Duo E7500": 2090,
    "Intel Core 2 Duo E7600": 2210,
    "Intel Core 2 Duo E8200": 2140,
    "Intel Core 2 Duo E8300": 2270,
    "Intel Core 2 Duo E8400": 2320,
    "Intel Core 2 Duo E8500": 2420,
    "Intel Core 2 Duo E8600": 2550,

    "Intel Core 2 Quad Q6600": 2970,
    "Intel Core 2 Quad Q6700": 3150,
    "Intel Core 2 Quad Q8200": 3190,
    "Intel Core 2 Quad Q8300": 3330,
    "Intel Core 2 Quad Q8400": 3470,
    "Intel Core 2 Quad Q9300": 3900,
    "Intel Core 2 Quad Q9400": 4100,
    "Intel Core 2 Quad Q9450": 4370,
    "Intel Core 2 Quad Q9500": 4230,
    "Intel Core 2 Quad Q9550": 4480,
    "Intel Core 2 Quad Q9650": 4700,
    "Intel Core 2 Extreme QX9650": 4580,
    "Intel Core 2 Extreme QX9770": 4850,

    // Intel 1st Gen Core

    "Intel Core i3-530": 2400,
    "Intel Core i3-540": 2550,
    "Intel Core i3-550": 2700,
    "Intel Core i3-560": 2850,

    "Intel Core i5-650": 3300,
    "Intel Core i5-660": 3450,
    "Intel Core i5-661": 3500,
    "Intel Core i5-670": 3600,
    "Intel Core i5-680": 3720,
    "Intel Core i5-750": 4050,
    "Intel Core i5-760": 4300,

    "Intel Core i7-860": 5150,
    "Intel Core i7-870": 5400,
    "Intel Core i7-875K": 5650,
    "Intel Core i7-920": 4950,
    "Intel Core i7-930": 5150,
    "Intel Core i7-950": 5480,
    "Intel Core i7-960": 5600,
    "Intel Core i7-965 Extreme": 5900,
    "Intel Core i7-970": 7050,
    "Intel Core i7-980X": 8650,
    "Intel Core i7-990X": 9050,

    // Intel 2nd Gen Sandy Bridge

    "Intel Core i3-2100": 3700,
    "Intel Core i3-2120": 3820,
    "Intel Core i3-2130": 3950,

    "Intel Core i5-2300": 4700,
    "Intel Core i5-2310": 4800,
    "Intel Core i5-2320": 4900,
    "Intel Core i5-2380P": 5100,
    "Intel Core i5-2400": 5200,
    "Intel Core i5-2405S": 5050,
    "Intel Core i5-2500": 6400,
    "Intel Core i5-2550K": 7100,

    "Intel Core i7-2600": 8200,
    "Intel Core i7-2600K": 8950,
    "Intel Core i7-2700K": 9300,

    // Intel 3rd Gen Ivy Bridge

    "Intel Core i3-3220": 4300,
    "Intel Core i3-3240": 4450,
    "Intel Core i3-3250": 4560,

    "Intel Core i5-3330": 5600,
    "Intel Core i5-3340": 5750,
    "Intel Core i5-3350P": 5900,
    "Intel Core i5-3450": 6200,
    "Intel Core i5-3470": 6500,
    "Intel Core i5-3550": 6800,
    "Intel Core i5-3570": 7200,
    "Intel Core i5-3570K": 8100,

    "Intel Core i7-3770": 9800,
    "Intel Core i7-3770K": 10400,

    // AMD Phenom II

    "AMD Phenom II X2 550": 1600,
    "AMD Phenom II X2 565": 1750,
    "AMD Phenom II X3 720": 2100,
    "AMD Phenom II X3 740": 2250,
    "AMD Phenom II X4 810": 2700,
    "AMD Phenom II X4 820": 2850,
    "AMD Phenom II X4 840": 3100,
    "AMD Phenom II X4 945": 3500,
    "AMD Phenom II X4 955": 3720,
    "AMD Phenom II X4 965": 3900,
    "AMD Phenom II X4 970": 4020,
    "AMD Phenom II X4 975": 4150,
    "AMD Phenom II X4 980": 4300,
    "AMD Phenom II X6 1045T": 4300,
    "AMD Phenom II X6 1055T": 4700,
    "AMD Phenom II X6 1075T": 5100,
    "AMD Phenom II X6 1090T": 5600,
    "AMD Phenom II X6 1100T": 5900,

    // AMD Athlon II

    "AMD Athlon II X2 250": 1450,
    "AMD Athlon II X2 270": 1700,
    "AMD Athlon II X3 450": 2100,
    "AMD Athlon II X4 620": 2550,
    "AMD Athlon II X4 640": 2900,
    "AMD Athlon II X4 645": 3050,
    "AMD Athlon II X4 650": 3150,

    // AMD A-Series

    "AMD A4-5300": 1500,
    "AMD A6-5400K": 1850,
    "AMD A6-6400K": 2200,
    "AMD A8-5500": 2700,
    "AMD A8-6600K": 3200,
    "AMD A10-5700": 3100,
    "AMD A10-5800K": 3450,
};

export default cpuBenchmarks;