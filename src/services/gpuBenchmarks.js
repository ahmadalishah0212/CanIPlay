const gpuBenchmarks = {
    // NVIDIA GTX 700

    "GeForce GTX 750": 3800,
    "GeForce GTX 750 Ti": 4200,
    "GeForce GTX 760": 5200,
    "GeForce GTX 770": 6100,
    "GeForce GTX 780": 7200,
    "GeForce GTX 780 Ti": 8300,

    // NVIDIA GTX 900

    "GeForce GTX 950": 5800,
    "GeForce GTX 960": 6400,
    "GeForce GTX 970": 9800,
    "GeForce GTX 980": 11200,
    "GeForce GTX 980 Ti": 13100,

    // NVIDIA GTX 10 Series

    "GeForce GTX 1050": 7800,
    "GeForce GTX 1050 Ti": 9400,
    "GeForce GTX 1060 3GB": 11200,
    "GeForce GTX 1060 6GB": 12300,
    "GeForce GTX 1070": 14500,
    "GeForce GTX 1070 Ti": 15900,
    "GeForce GTX 1080": 17100,
    "GeForce GTX 1080 Ti": 20300,

    // NVIDIA GTX 16 Series

    "GeForce GTX 1630": 7200,
    "GeForce GTX 1650": 8900,
    "GeForce GTX 1650 SUPER": 10900,
    "GeForce GTX 1660": 12800,
    "GeForce GTX 1660 SUPER": 14100,
    "GeForce GTX 1660 Ti": 14500,

    // NVIDIA RTX 20 Series

    "GeForce RTX 2060": 16400,
    "GeForce RTX 2060 SUPER": 18300,
    "GeForce RTX 2070": 18900,
    "GeForce RTX 2070 SUPER": 20800,
    "GeForce RTX 2080": 21400,
    "GeForce RTX 2080 SUPER": 22800,
    "GeForce RTX 2080 Ti": 25800,

    // NVIDIA RTX 30 Series

    "GeForce RTX 3050": 16600,
    "GeForce RTX 3060": 20100,
    "GeForce RTX 3060 Ti": 25300,
    "GeForce RTX 3070": 26900,
    "GeForce RTX 3070 Ti": 28900,
    "GeForce RTX 3080 10GB": 32900,
    "GeForce RTX 3080 12GB": 34500,
    "GeForce RTX 3080 Ti": 35500,
    "GeForce RTX 3090": 38200,
    "GeForce RTX 3090 Ti": 40100,

    // NVIDIA RTX 40 Series

    "GeForce RTX 4060": 24800,
    "GeForce RTX 4060 Ti": 29100,
    "GeForce RTX 4070": 35800,
    "GeForce RTX 4070 SUPER": 39200,
    "GeForce RTX 4070 Ti": 43000,
    "GeForce RTX 4070 Ti SUPER": 46800,
    "GeForce RTX 4080": 50500,
    "GeForce RTX 4080 SUPER": 52500,
    "GeForce RTX 4090": 64000,

    // AMD RX 400

    "Radeon RX 460": 5200,
    "Radeon RX 470": 8200,
    "Radeon RX 480": 9300,

    // AMD RX 500

    "Radeon RX 550": 3300,
    "Radeon RX 560": 5300,
    "Radeon RX 570": 9400,
    "Radeon RX 580": 11200,
    "Radeon RX 590": 12600,

    // AMD Vega

    "Radeon RX Vega 56": 16200,
    "Radeon RX Vega 64": 17900,
    "Radeon VII": 22300,

    // AMD RX 5000

    "Radeon RX 5500 XT": 11200,
    "Radeon RX 5600 XT": 16300,
    "Radeon RX 5700": 18600,
    "Radeon RX 5700 XT": 21200,

    // AMD RX 6000

    "Radeon RX 6400": 10900,
    "Radeon RX 6500 XT": 12800,
    "Radeon RX 6600": 18900,
    "Radeon RX 6600 XT": 22200,
    "Radeon RX 6650 XT": 23800,
    "Radeon RX 6700": 24200,
    "Radeon RX 6700 XT": 27600,
    "Radeon RX 6750 XT": 29400,
    "Radeon RX 6800": 31900,
    "Radeon RX 6800 XT": 36800,
    "Radeon RX 6900 XT": 40200,
    "Radeon RX 6950 XT": 43200,

    // AMD RX 7000

    "Radeon RX 7600": 24600,
    "Radeon RX 7700 XT": 34500,
    "Radeon RX 7800 XT": 39800,
    "Radeon RX 7900 GRE": 44400,
    "Radeon RX 7900 XT": 51000,
    "Radeon RX 7900 XTX": 56200,

    // Intel Arc

    "Intel Arc A380": 9200,
    "Intel Arc A580": 18100,
    "Intel Arc A750": 21700,
    "Intel Arc A770 8GB": 24100,
    "Intel Arc A770 16GB": 24800,

    // Mobile NVIDIA

    "GeForce GTX 1050 Mobile": 7200,
    "GeForce GTX 1050 Ti Mobile": 8600,
    "GeForce GTX 1060 Mobile": 10800,
    "GeForce GTX 1070 Mobile": 13800,
    "GeForce GTX 1080 Mobile": 16100,

    "GeForce RTX 2050 Mobile": 9800,
    "GeForce RTX 2060 Mobile": 15300,
    "GeForce RTX 2070 Mobile": 17400,
    "GeForce RTX 2080 Mobile": 19800,

    "GeForce RTX 3050 Laptop": 14900,
    "GeForce RTX 3050 Ti Laptop": 16200,
    "GeForce RTX 3060 Laptop": 19600,
    "GeForce RTX 3070 Laptop": 25500,
    "GeForce RTX 3070 Ti Laptop": 28600,
    "GeForce RTX 3080 Laptop": 30900,
    "GeForce RTX 3080 Ti Laptop": 33700,

    "GeForce RTX 4050 Laptop": 21400,
    "GeForce RTX 4060 Laptop": 26700,
    "GeForce RTX 4070 Laptop": 31400,
    "GeForce RTX 4080 Laptop": 42500,
    "GeForce RTX 4090 Laptop": 51000,

    // Mobile AMD

    "Radeon RX 5500M": 10200,
    "Radeon RX 5600M": 14900,
    "Radeon RX 6600M": 18300,
    "Radeon RX 6650M": 20700,
    "Radeon RX 6700M": 21900,
    "Radeon RX 6800M": 28400,
    "Radeon RX 6850M XT": 32500,
    "Radeon RX 7600M XT": 26400,
    "Radeon RX 7700S": 24800,
    "Radeon RX 7900M": 47600,

    // NVIDIA GTX 600

    "GeForce GTX 650": 3000,
    "GeForce GTX 650 Ti": 3600,
    "GeForce GTX 660": 4700,
    "GeForce GTX 660 Ti": 5500,
    "GeForce GTX 670": 6300,
    "GeForce GTX 680": 7100,
    "GeForce GTX 690": 9800,

    // NVIDIA GTX 500

    "GeForce GTX 550 Ti": 2100,
    "GeForce GTX 560": 2700,
    "GeForce GTX 560 Ti": 3400,
    "GeForce GTX 570": 4200,
    "GeForce GTX 580": 5000,
    "GeForce GTX 590": 6500,

    // NVIDIA GTX 400

    "GeForce GTX 460": 2200,
    "GeForce GTX 465": 2400,
    "GeForce GTX 470": 3000,
    "GeForce GTX 480": 3700,
    "GeForce GTX 560 SE": 2500,

    // NVIDIA Titan

    "NVIDIA GeForce GTX Titan": 11800,
    "NVIDIA GeForce GTX Titan Black": 13200,
    "NVIDIA GeForce GTX Titan X": 15200,
    "NVIDIA Titan X Pascal": 19800,
    "NVIDIA Titan V": 31200,
    "NVIDIA Titan RTX": 28700,

    // NVIDIA Quadro

    "Quadro K2000": 2200,
    "Quadro K2200": 4200,
    "Quadro K4000": 3800,
    "Quadro K4200": 5600,
    "Quadro K5000": 6100,
    "Quadro M2000": 6500,
    "Quadro M4000": 8200,
    "Quadro M5000": 11500,
    "Quadro P1000": 7600,
    "Quadro P2000": 9800,
    "Quadro P2200": 12200,
    "Quadro P4000": 15800,
    "Quadro P5000": 20500,
    "Quadro RTX 3000": 18900,
    "Quadro RTX 4000": 23100,
    "Quadro RTX 5000": 27200,
    "Quadro RTX 6000": 32500,
    "Quadro RTX 8000": 33800,

    // NVIDIA RTX A Series

    "NVIDIA RTX A2000": 22800,
    "NVIDIA RTX A3000": 24600,
    "NVIDIA RTX A4000": 29800,
    "NVIDIA RTX A4500": 35300,
    "NVIDIA RTX A5000": 40100,
    "NVIDIA RTX A5500": 43000,
    "NVIDIA RTX A6000": 47600,

    // AMD HD Series

    "Radeon HD 7750": 1700,
    "Radeon HD 7770": 2400,
    "Radeon HD 7790": 2900,
    "Radeon HD 7850": 3400,
    "Radeon HD 7870": 4100,
    "Radeon HD 7950": 5000,
    "Radeon HD 7970": 5900,

    // AMD R7

    "Radeon R7 240": 1200,
    "Radeon R7 250": 1800,
    "Radeon R7 250X": 2400,
    "Radeon R7 260": 2700,
    "Radeon R7 260X": 3100,
    "Radeon R7 265": 3800,
    "Radeon R7 360": 4300,
    "Radeon R7 370": 5800,

    // AMD R9

    "Radeon R9 270": 4200,
    "Radeon R9 270X": 4600,
    "Radeon R9 280": 5200,
    "Radeon R9 280X": 6200,
    "Radeon R9 285": 6100,
    "Radeon R9 290": 7300,
    "Radeon R9 290X": 8200,
    "Radeon R9 380": 7200,
    "Radeon R9 380X": 7900,
    "Radeon R9 390": 9300,
    "Radeon R9 390X": 10100,
    "Radeon Fury": 11200,
    "Radeon Fury X": 12100,
    "Radeon Nano": 10900,

    // AMD Pro

    "Radeon Pro WX 2100": 3100,
    "Radeon Pro WX 3100": 4700,
    "Radeon Pro WX 4100": 7200,
    "Radeon Pro WX 5100": 10100,
    "Radeon Pro WX 7100": 13200,
    "Radeon Pro W5500": 14900,
    "Radeon Pro W6600": 22800,
    "Radeon Pro W6800": 39400,

    // Intel Arc Mobile

    "Intel Arc A350M": 7800,
    "Intel Arc A370M": 9500,
    "Intel Arc A530M": 14300,
    "Intel Arc A550M": 17500,
    "Intel Arc A730M": 23000,
    "Intel Arc A770M": 26700,

    // Intel Iris / UHD

    "Intel Iris Xe Graphics G7": 3800,
    "Intel Iris Plus G7": 2900,
    "Intel Iris Pro 580": 2600,
    "Intel UHD Graphics 620": 1400,
    "Intel UHD Graphics 630": 1500,
    "Intel UHD Graphics 730": 2100,
    "Intel UHD Graphics 750": 2600,
    "Intel UHD Graphics 770": 3400,

    // AMD Integrated

    "Radeon Vega 3": 1500,
    "Radeon Vega 6": 2200,
    "Radeon Vega 7": 2800,
    "Radeon Vega 8": 3300,
    "Radeon 660M": 5100,
    "Radeon 680M": 7900,
    "Radeon 740M": 3900,
    "Radeon 760M": 8300,
    "Radeon 780M": 9800,
    "Radeon 890M": 11800,

    // NVIDIA RTX 50 Series

    "GeForce RTX 5060": 33500,
    "GeForce RTX 5060 Ti": 38200,
    "GeForce RTX 5070": 47200,
    "GeForce RTX 5070 Ti": 56500,
    "GeForce RTX 5080": 68200,
    "GeForce RTX 5090": 84500,

    // NVIDIA RTX 50 Laptop

    "GeForce RTX 5060 Laptop": 30100,
    "GeForce RTX 5070 Laptop": 39200,
    "GeForce RTX 5070 Ti Laptop": 45400,
    "GeForce RTX 5080 Laptop": 55800,
    "GeForce RTX 5090 Laptop": 67200,

    // NVIDIA RTX 3050 Variants

    "GeForce RTX 3050 6GB": 15400,
    "GeForce RTX 3050 8GB": 17100,

    // NVIDIA RTX 4060 Variants

    "GeForce RTX 4060 8GB": 24900,

    // NVIDIA RTX 4070 Variants

    "GeForce RTX 4070 12GB": 35900,

    // NVIDIA RTX 4080 Variants

    "GeForce RTX 4080 16GB": 50600,

    // NVIDIA GT Series

    "GeForce GT 710": 520,
    "GeForce GT 720": 640,
    "GeForce GT 730 DDR3": 850,
    "GeForce GT 730 GDDR5": 1320,
    "GeForce GT 740": 1850,
    "GeForce GT 1030 DDR4": 1650,
    "GeForce GT 1030 GDDR5": 2550,

    // NVIDIA MX Series

    "GeForce MX110": 900,
    "GeForce MX130": 1050,
    "GeForce MX150": 2150,
    "GeForce MX230": 1750,
    "GeForce MX250": 2550,
    "GeForce MX330": 2950,
    "GeForce MX350": 4450,
    "GeForce MX450": 6450,
    "GeForce MX550": 7600,
    "GeForce MX570": 11600,

    // NVIDIA RTX Ada Laptop

    "RTX 1000 Ada Laptop": 18900,
    "RTX 2000 Ada Laptop": 24700,
    "RTX 3000 Ada Laptop": 31200,
    "RTX 3500 Ada Laptop": 35600,
    "RTX 4000 Ada Laptop": 41700,
    "RTX 5000 Ada Laptop": 50300,

    // NVIDIA RTX Ada Workstation

    "NVIDIA RTX 2000 Ada": 21400,
    "NVIDIA RTX 4000 Ada": 33800,
    "NVIDIA RTX 4500 Ada": 41400,
    "NVIDIA RTX 5000 Ada": 46800,
    "NVIDIA RTX 5880 Ada": 59600,
    "NVIDIA RTX 6000 Ada": 70500,

    // AMD RX 5000 Refresh

    "Radeon RX 5300": 8900,
    "Radeon RX 5300 XT": 9600,

    // AMD RX 6000 Additional

    "Radeon RX 6400 Low Profile": 10600,
    "Radeon RX 6550M": 17100,
    "Radeon RX 6700S": 21200,
    "Radeon RX 6800S": 26900,

    // AMD RX 7000 Additional

    "Radeon RX 7600 XT": 27100,
    "Radeon RX 7650 GRE": 28400,
    "Radeon RX 7650 XT": 30100,
    "Radeon RX 7700": 32200,
    "Radeon RX 7800": 37200,
    "Radeon RX 7900M": 47400,

    // AMD PRO W7000

    "Radeon PRO W7500": 25300,
    "Radeon PRO W7600": 28900,
    "Radeon PRO W7700": 34700,
    "Radeon PRO W7800": 51200,
    "Radeon PRO W7900": 64800,

    // Intel Arc Battlemage

    "Intel Arc B570": 23600,
    "Intel Arc B580": 26900,

    // Intel Arc Additional

    "Intel Arc A310": 6100,
    "Intel Arc Pro A40": 9800,
    "Intel Arc Pro A50": 13200,
    "Intel Arc Pro A60": 22100,

    // Intel Integrated

    "Intel Arc Graphics 130V": 7100,
    "Intel Arc Graphics 140V": 9200,

    // AMD Integrated RDNA3

    "Radeon 610M": 2100,
    "Radeon 610M 7600 Series": 2200,
    "Radeon 610M 8000 Series": 2300,
    "Radeon 740M 7600 Series": 3900,
    "Radeon 740M 8000 Series": 4100,
    "Radeon 760M 7600 Series": 8350,
    "Radeon 760M 8000 Series": 8600,
    "Radeon 780M 7000 Series": 9800,
    "Radeon 780M 8000 Series": 10100,
    "Radeon 880M": 10800,
    "Radeon 890M": 11900,

    // Older AMD

    "Radeon HD 5450": 420,
    "Radeon HD 5570": 780,
    "Radeon HD 5670": 1100,
    "Radeon HD 5750": 1500,
    "Radeon HD 5770": 1850,
    "Radeon HD 5830": 2200,
    "Radeon HD 5850": 2500,
    "Radeon HD 5870": 2800,
    "Radeon HD 6850": 2300,
    "Radeon HD 6870": 2700,
    "Radeon HD 6950": 3100,
    "Radeon HD 6970": 3500,
    "Radeon HD 6990": 5100,

    // Older NVIDIA

    "GeForce GTS 450": 1400,
    "GeForce GTS 250": 980,
    "GeForce 9800 GT": 1200,
    "GeForce 8800 GT": 760,
    "GeForce 8800 GTS": 820,
    "GeForce GTX 260": 1200,
    "GeForce GTX 275": 1450,
    "GeForce GTX 280": 1600,
    "GeForce GTX 285": 1750,
    "GeForce GTX 295": 2450,
    "NVIDIA GeForce 8800 GT": 700,
    "NVIDIA GeForce 9600 GT": 850,
    "NVIDIA GeForce 9800 GT": 1050,
    "NVIDIA GeForce GTS 250": 1250,
    "NVIDIA GeForce GTX 260": 1550,
    "NVIDIA GeForce GTX 275": 1850,
    "NVIDIA GeForce GTX 280": 2050,
    "NVIDIA GeForce GTX 285": 2250,
    "NVIDIA GeForce GTX 460": 2500,
    "NVIDIA GeForce GTX 470": 3200,
    "NVIDIA GeForce GTX 480": 3700,
    // NVIDIA GeForce 8 / 9 / 200 / 300 Series

    "GeForce 8800 GTS 512": 980,
    "GeForce 9600 GT": 860,
    "GeForce 9600 GSO": 690,
    "GeForce 9800 GTX": 1380,
    "GeForce 9800 GTX+": 1450,
    "GeForce GTS 240": 980,
    "GeForce GTS 250 1GB": 1040,
    "GeForce GTS 450 GDDR5": 1480,
    "GeForce GTX 260 Core 216": 1330,
    "GeForce GTX 275": 1520,
    "GeForce GTX 280": 1680,
    "GeForce GTX 285": 1810,
    "GeForce GTX 295": 2510,

    // NVIDIA GTX 500

    "GeForce GTX 555": 2950,
    "GeForce GTX 560 SE": 2480,
    "GeForce GTX 560 Ti 448": 3920,
    "GeForce GTX 580 3GB": 5150,

    // NVIDIA GTX 600

    "GeForce GTX 645": 2080,
    "GeForce GTX 650 Ti BOOST": 4050,
    "GeForce GTX 760 OEM": 4930,
    "GeForce GTX 780 3GB": 7180,
    "GeForce GTX Titan Z": 24800,

    // NVIDIA GTX 900

    "GeForce GTX 950 2GB": 5850,
    "GeForce GTX 960 4GB": 6460,
    "GeForce GTX 970 4GB": 9830,
    "GeForce GTX 980 4GB": 11250,

    // NVIDIA GTX 10

    "GeForce GTX 1060 Max-Q": 10300,
    "GeForce GTX 1070 Max-Q": 12400,
    "GeForce GTX 1080 Max-Q": 14600,

    // NVIDIA RTX 20

    "GeForce RTX 2060 12GB": 16800,
    "GeForce RTX 2080 Max-Q": 18100,

    // AMD Radeon HD

    "Radeon HD 6850": 2360,
    "Radeon HD 6870": 2720,
    "Radeon HD 6950": 3180,
    "Radeon HD 6970": 3540,
    "Radeon HD 6990": 4980,

    // AMD R5

    "Radeon R5 230": 630,
    "Radeon R5 235": 710,
    "Radeon R5 240": 880,
    "Radeon R5 340X": 1160,

    // AMD R7

    "Radeon R7 350": 3920,

    // AMD R9

    "Radeon R9 295X2": 18200,
    "Radeon R9 Fury": 11100,

    // AMD Polaris

    "Radeon RX 470 4GB": 8240,
    "Radeon RX 480 8GB": 9360,
    "Radeon RX 570 8GB": 9440,
    "Radeon RX 580 8GB": 11260,

    // AMD RDNA

    "Radeon RX 6600 LE": 18300,
    "Radeon RX 6750 GRE": 28100,

    // Intel Arc

    "Intel Arc A770 LE": 24700,

    // Intel Integrated

    "Intel HD Graphics 4000": 690,
    "Intel HD Graphics 4400": 760,
    "Intel HD Graphics 4600": 920,
    "Intel HD Graphics 5000": 1180,
    "Intel HD Graphics 510": 730,
    "Intel HD Graphics 520": 980,
    "Intel HD Graphics 530": 1350,
    "Intel HD Graphics 5500": 980,
    "Intel HD Graphics 6000": 1410,
    "Intel HD Graphics 610": 690,
    "Intel HD Graphics 615": 960,
    "Intel HD Graphics 620": 1360,
    "Intel HD Graphics 630": 1520,

    // AMD Integrated

    "Radeon R5 Graphics": 920,
    "Radeon R6 Graphics": 1320,
    "Radeon R7 Graphics": 1710,
    "Radeon RX Vega 10": 4010,
    "Radeon RX Vega 11": 4620,
    "GeForce 9800 GT 1GB":441,
    "GeForce 9800 GT":441,
}

export default gpuBenchmarks;