const rawCollageList = [
    {
        "id": "01003",
        "college": "MALASIQUI AGNO VALLEY COLLEGE"
    },
    {
        "id": "01005",
        "college": "ASBURY COLLEGE"
    },
    {
        "id": "01006",
        "college": "ASIACAREER COLLEGE FOUNDATION"
    },
    {
        "id": "01007",
        "college": "BACARRA MEDICAL CENTER SCHOOL OF MIDWIFERY"
    },
    {
        "id": "01012",
        "college": "CICOSAT COLLEGES"
    },
    {
        "id": "01014",
        "college": "COLEGIO DE DAGUPAN"
    },
    {
        "id": "01016",
        "college": "DAGUPAN COLLEGES FOUNDATION"
    },
    {
        "id": "01017",
        "college": "DATA CENTER COLLEGE OF THE PHILIPPINES OF LAOAG CITY"
    },
    {
        "id": "01018",
        "college": "DIVINE WORD COLLEGE OF LAOAG"
    },
    {
        "id": "01019",
        "college": "DIVINE WORD COLLEGE OF URDANETA"
    },
    {
        "id": "01020",
        "college": "DIVINE WORD COLLEGE OF VIGAN"
    },
    {
        "id": "01021",
        "college": "DON MARIANO MARCOS MEMORIAL STATE UNIVERSITY-SOUTH LA UNION"
    },
    {
        "id": "01023",
        "college": "DON MARIANO MARCOS MEMORIAL STATE UNIVERSITY-MID LA UNION"
    },
    {
        "id": "01023a",
        "college": "DON MARIANO MARCOS MEMORIAL STATE UNIVERSITY-OPEN UNIVERSITY"
    },
    {
        "id": "01026",
        "college": "DON MARIANO MARCOS MEMORIAL STATE UNIVERSITY-NORTH LA UNION-MAIN CAMPUS"
    },
    {
        "id": "01029",
        "college": "THE GREAT PLEBEIAN COLLEGE"
    },
    {
        "id": "01031",
        "college": "ILOCOS SUR POLYTECHNIC STATE COLLEGE"
    },
    {
        "id": "01032",
        "college": "ILOCOS SUR COMMUNITY COLLEGE",
        "__EMPTY": "D"
    },
    {
        "id": "01034",
        "college": "LORMA COLLEGES"
    },
    {
        "id": "01035",
        "college": "LUNA COLLEGES"
    },
    {
        "id": "01036",
        "college": "UNIVERSITY OF LUZON"
    },
    {
        "id": "01037",
        "college": "LYCEUM NORTHERN LUZON"
    },
    {
        "id": "01040",
        "college": "MARIANO MARCOS STATE UNIVERSITY-MAIN"
    },
    {
        "id": "01041",
        "college": "MARY HELP OF CHRISTIANS COLLEGE SEMINARY"
    },
    {
        "id": "01043",
        "college": "MARIANO MARCOS STATE UNIVERSITY-COLLEGE OF AQUATIC SCIENCES AND APPLIED TECHNOLOGY"
    },
    {
        "id": "01044",
        "college": "MARIANO MARCOS STATE UNIVERSITY-COLLEGE OF AGRICULTURE AND FORESTRY-DINGRAS"
    },
    {
        "id": "01045",
        "college": "MARIANO MARCOS STATE UNIVERSITY-COLLEGE OF TEACHER EDUCATION-LAOAG CITY"
    },
    {
        "id": "01046",
        "college": "MARIANO MARCOS STATE UNIVERSITY-COLLEGE OF INDUSTRIAL TECHNOLOGY-LAOAG CITY"
    },
    {
        "id": "01048",
        "college": "NORTHERN CHRISTIAN COLLEGE"
    },
    {
        "id": "01050",
        "college": "NORTHERN LUZON ADVENTIST COLLEGE"
    },
    {
        "id": "01051",
        "college": "NORTHERN PHILIPPINES COLLEGE FOR MARITIME, SCIENCE AND TECHNOLOGY"
    },
    {
        "id": "01052",
        "college": "NORTHWESTERN UNIVERSITY"
    },
    {
        "id": "01053",
        "college": "OSIAS EDUCATIONAL FOUNDATION"
    },
    {
        "id": "01054",
        "college": "PALARIS COLLEGE"
    },
    {
        "id": "01055",
        "college": "PANPACIFIC UNIVERSITY NORTH PHILIPPINES-URDANETA CITY"
    },
    {
        "id": "01057",
        "college": "PANGASINAN MERCHANT MARINE ACADEMY"
    },
    {
        "id": "01058",
        "college": "PANGASINAN STATE UNIVERSITY"
    },
    {
        "id": "01058a",
        "college": "PANGASINAN STATE UNIVERSITY-OPEN UNIVERSITY"
    },
    {
        "id": "01058b",
        "college": "PANGASINAN STATE UNIVERSITY-ALAMINOS CITY"
    },
    {
        "id": "01059",
        "college": "PERPETUAL HELP COLLEGE OF PANGASINAN"
    },
    {
        "id": "01060",
        "college": "POLYTECHNIC COLLEGE OF LA UNION"
    },
    {
        "id": "01061",
        "college": "PHILIPPINE COLLEGE OF SCIENCE AND TECHNOLOGY"
    },
    {
        "id": "01062",
        "college": "PIMSAT COLLEGES-DAGUPAN"
    },
    {
        "id": "01064",
        "college": "PANGASINAN STATE UNIVERSITY-ASINGAN"
    },
    {
        "id": "01065",
        "college": "PANGASINAN STATE UNIVERSITY-BAYAMBANG"
    },
    {
        "id": "01066",
        "college": "PANGASINAN STATE UNIVERSITY-BINMALEY"
    },
    {
        "id": "01067",
        "college": "PANGASINAN STATE UNIVERSITY-INFANTA"
    },
    {
        "id": "01068",
        "college": "PANGASINAN STATE UNIVERSITY-SAN CARLOS CITY"
    },
    {
        "id": "01069",
        "college": "PANGASINAN STATE UNIVERSITY-STA. MARIA"
    },
    {
        "id": "01070",
        "college": "PANGASINAN STATE UNIVERSITY-URDANETA CITY"
    },
    {
        "id": "01073",
        "college": "SAINT COLUMBAN'S COLLEGE"
    },
    {
        "id": "01074",
        "college": "SAINT LOUIS COLLEGE-CITY OF SAN FERNANDO"
    },
    {
        "id": "01075",
        "college": "SAINT MARY'S COLLEGE STA. MARIA, ILOCOS SUR"
    },
    {
        "id": "01076",
        "college": "SAINT PAUL COLLEGE OF ILOCOS SUR"
    },
    {
        "id": "01077",
        "college": "SAN CARLOS COLLEGE"
    },
    {
        "id": "01078",
        "college": "SEA AND SKY COLLEGE"
    },
    {
        "id": "01079",
        "college": "UNION CHRISTIAN COLLEGE"
    },
    {
        "id": "01080",
        "college": "UNIVERSITY OF NORTHERN PHILIPPINES"
    },
    {
        "id": "01081",
        "college": "UNIVERSITY OF PANGASINAN"
    },
    {
        "id": "01082",
        "college": "NORTH LUZON PHILIPPINES STATE COLLEGE"
    },
    {
        "id": "01083",
        "college": "NJ VALDEZ COLLEGES FOUNDATION"
    },
    {
        "id": "01084",
        "college": "URDANETA CITY UNIVERSITY"
    },
    {
        "id": "01086",
        "college": "VIRGEN MILAGROSA UNIVERSITY FOUNDATION"
    },
    {
        "id": "01088",
        "college": "ILOCOS SUR POLYTECHNIC STATE COLLEGE-COLLEGE OF ENGINEERING AND TECHNOLOGY-SANTIAGO"
    },
    {
        "id": "01089",
        "college": "ILOCOS SUR POLYTECHNIC STATE COLLEGE-COLLEGE OF ARTS AND SCIENCES-TAGUDIN"
    },
    {
        "id": "01090",
        "college": "ILOCOS SUR POLYTECHNIC STATE COLLEGE-COLLEGE OF FISHERIES AND MARINE SCIENCES-NARVACAN"
    },
    {
        "id": "01091",
        "college": "ILOCOS SUR POLYTECHNIC STATE COLLEGE-CERVANTES"
    },
    {
        "id": "01094",
        "college": "ILOCOS SUR POLYTECHNIC STATE COLLEGE-CANDON"
    },
    {
        "id": "01098",
        "college": "METRO-DAGUPAN COLLEGES"
    },
    {
        "id": "01100",
        "college": "PASS COLLEGE"
    },
    {
        "id": "01101",
        "college": "AMA COMPUTER COLLEGE-DAGUPAN CITY"
    },
    {
        "id": "01102",
        "college": "AMA COMPUTER COLLEGE-LAOAG CITY"
    },
    {
        "id": "01103",
        "college": "LYCEUM NORTHWESTERN UNIVERSITY"
    },
    {
        "id": "01104",
        "college": "MACRO COLLEGES"
    },
    {
        "id": "01105",
        "college": "STA. VERONICA COLLEGE"
    },
    {
        "id": "01106",
        "college": "STI COLLEGE-SAN FERNANDO CITY"
    },
    {
        "id": "01107",
        "college": "SYSTEMS TECHNOLOGY INSTITUTE (STI) COLLEGE-DAGUPAN CITY"
    },
    {
        "id": "01108",
        "college": "AMA COMPUTER COLLEGE-LA UNION"
    },
    {
        "id": "01109",
        "college": "GOLDEN WEST COLLEGES"
    },
    {
        "id": "01110",
        "college": "LYCEUM NORTHWESTERN UNIVERSITY-URDANETA CAMPUS"
    },
    {
        "id": "01111",
        "college": "DATA CENTER COLLEGE OF THE PHILIPPINES-VIGAN CITY"
    },
    {
        "id": "01113",
        "college": "COLEGIO SAN JOSE DE ALAMINOS"
    },
    {
        "id": "01114",
        "college": "COLEGIO DE SAN JUAN DE LETRAN-MANAOAG"
    },
    {
        "id": "01115",
        "college": "SOUTH ILOCANDIA COLLEGE OF ARTS AND TECHNOLOGY"
    },
    {
        "id": "01116",
        "college": "LA UNION COLLEGE OF SCIENCE AND TECHNOLOGY"
    },
    {
        "id": "01117",
        "college": "LUZON COLLEGE OF SCIENCE & TECHNOLOGY (URDANETA)"
    },
    {
        "id": "01119",
        "college": "MYSTICAL ROSE COLLEGE OF SCIENCE AND TECHNOLOGY"
    },
    {
        "id": "01121",
        "college": "ST. THERESE COLLEGE FOUNDATION"
    },
    {
        "id": "01122",
        "college": "ABE INTERNATIONAL COLLEGE OF BUSINESS AND ACCOUNTANCY-URDANETA CITY"
    },
    {
        "id": "01124",
        "college": "LA FINN'S SCHOLASTICA"
    },
    {
        "id": "01127",
        "college": "PANPACIFIC UNIVERSITY NORTH PHILIPPINES-TAYUG"
    },
    {
        "id": "01128",
        "college": "KINGFISHER SCHOOL OF BUSINESS & FINANCE"
    },
    {
        "id": "01129",
        "college": "NICOSAT COLLEGES"
    },
    {
        "id": "01130",
        "college": "AIE COLLEGE"
    },
    {
        "id": "01131",
        "college": "ST. CAMILLUS COLLEGE OF MANAOAG FOUNDATION"
    },
    {
        "id": "01132",
        "college": "INTERNATIONAL COLLEGES FOR EXCELLENCE, INC"
    },
    {
        "id": "01133",
        "college": "PHILIPPINE COLLEGE OF NORTHWESTERN LUZON"
    },
    {
        "id": "01134",
        "college": "PHILIPPINE DARAKBANG THEOLOGICAL COLLEGE"
    },
    {
        "id": "01135",
        "college": "SAINT JOHN BOSCO COLLEGE OF NORTHERN LUZON"
    },
    {
        "id": "01136",
        "college": "UNIVERSITY OF EASTERN PANGASINAN"
    },
    {
        "id": "01137",
        "college": "ROSALES-WESLEYAN BIBLE COLLEGE"
    },
    {
        "id": "01140",
        "college": "LA UNION CHRISTIAN COMPREHENSIVE COLLEGE"
    },
    {
        "id": "01141",
        "college": "IMMACULATE CONCEPTION SCHOOL OF THEOLOGY"
    },
    {
        "id": "01142",
        "college": "POLYTECHNIC COLLEGES OF REGION 1"
    },
    {
        "id": "01143",
        "college": "WCC AERONAUTICAL & TECHNOLOGICAL COLLEGE"
    },
    {
        "id": "01144",
        "college": "PIMSAT COLLEGES-SAN CARLOS CITY"
    },
    {
        "id": "01145",
        "college": "BINALATONGAN COMMUNITY COLLEGE"
    },
    {
        "id": "01146",
        "college": "MARY HELP OF CHRISTIANS THEOLOGY SEMINARY"
    },
    {
        "id": "01147",
        "college": "STI COLLEGE-VIGAN"
    },
    {
        "id": "01148",
        "college": "STI EDUCATION SERVICES GROUP"
    },
    {
        "id": "01149",
        "college": "SE\u00d1OR TESORO COLLEGE"
    },
    {
        "id": "01150",
        "college": "PHINMA-UPANG COLLEGE URDANETA"
    },
    {
        "id": "01151",
        "college": "MARY CAUSE OF OUR JOY COLLEGE SEMINARY, INC."
    },
    {
        "id": "02001",
        "college": "ALDERSGATE COLLEGE"
    },
    {
        "id": "02002",
        "college": "ISABELA STATE UNIVERSITY-ANGADANAN CAMPUS"
    },
    {
        "id": "02003",
        "college": "BATANES STATE COLLEGE"
    },
    {
        "id": "02004",
        "college": "UNIVERSITY OF CAGAYAN VALLEY"
    },
    {
        "id": "02005",
        "college": "CAGAYAN STATE UNIVERSITY-TUGUEGARAO (CARIG)"
    },
    {
        "id": "02006",
        "college": "ISABELA STATE UNIVERSITY-CAUAYAN CAMPUS"
    },
    {
        "id": "02007",
        "college": "CAGAYAN STATE UNIVERSITY-APARRI"
    },
    {
        "id": "02009",
        "college": "CAGAYAN STATE UNIVERSITY-GONZAGA"
    },
    {
        "id": "02010",
        "college": "CAGAYAN STATE UNIVERSITY-LALLO"
    },
    {
        "id": "02011",
        "college": "CAGAYAN STATE UNIVERSITY-LASAM"
    },
    {
        "id": "02012",
        "college": "CAGAYAN STATE UNIVERSITY-PIAT"
    },
    {
        "id": "02013",
        "college": "CAGAYAN STATE UNIVERSITY-SANCHEZ MIRA"
    },
    {
        "id": "02015",
        "college": "ISABELA STATE UNIVERSITY-SAN MARIANO CAMPUS"
    },
    {
        "id": "02016",
        "college": "EVELAND CHRISTIAN COLLEGE"
    },
    {
        "id": "02018",
        "college": "ISABELA COLLEGES"
    },
    {
        "id": "02020",
        "college": "ISABELA STATE UNIVERSITY-MAIN (ECHAGUE)"
    },
    {
        "id": "02021",
        "college": "ISABELA STATE UNIVERSITY-CABAGAN"
    },
    {
        "id": "02022",
        "college": "ISABELA STATE UNIVERSITY-ILAGAN CAMPUS"
    },
    {
        "id": "02023",
        "college": "ISABELA STATE UNIVERSITY-JONES CAMPUS"
    },
    {
        "id": "02024",
        "college": "ISABELA STATE UNIVERSITY-ROXAS CAMPUS"
    },
    {
        "id": "02025",
        "college": "ISABELA STATE UNIVERSITY-SAN MATEO CAMPUS"
    },
    {
        "id": "02026",
        "college": "UNIVERSITY OF LA SALETTE"
    },
    {
        "id": "02027",
        "college": "LYCEUM OF APARRI"
    },
    {
        "id": "02028",
        "college": "LYCEUM OF TUAO"
    },
    {
        "id": "02030",
        "college": "MEDICAL COLLEGES OF NORTHERN PHILIPPINES"
    },
    {
        "id": "02032",
        "college": "NORTHEASTERN COLLEGE"
    },
    {
        "id": "02033",
        "college": "NORTHERN CAGAYAN COLLEGES FOUNDATION"
    },
    {
        "id": "02034",
        "college": "NUEVA VIZCAYA STATE UNIVERSITY - MAIN, BAYOMBONG"
    },
    {
        "id": "02035",
        "college": "NUEVA VIZCAYA STATE UNIVERSITY-BAMBANG"
    },
    {
        "id": "02036",
        "college": "OUR LADY OF THE PILLAR COLLEGE-CAUAYAN"
    },
    {
        "id": "02037",
        "college": "LA PATRIA COLLEGE"
    },
    {
        "id": "02039",
        "college": "PLT COLLEGE"
    },
    {
        "id": "02040",
        "college": "PHILIPPINE NORMAL UNIVERSITY-NORTH LUZON CAMPUS"
    },
    {
        "id": "02041",
        "college": "QUEZON COLLEGES OF THE NORTH"
    },
    {
        "id": "02042",
        "college": "QUIRINO STATE UNIVERSITY - CABARROGUIS"
    },
    {
        "id": "02043",
        "college": "QUIRINO STATE UNIVERSITY"
    },
    {
        "id": "02043a",
        "college": "QUIRINO STATE UNIVERSITY - MADDELA"
    },
    {
        "id": "02045",
        "college": "SAINT ANTHONY'S COLLEGE"
    },
    {
        "id": "02046",
        "college": "SAINT DOMINIC COLLEGE OF BATANES"
    },
    {
        "id": "02047",
        "college": "ST. FERDINAND COLLEGE-ILAGAN"
    },
    {
        "id": "02048",
        "college": "SAINT JOSEPH'S COLLEGE OF BAGGAO"
    },
    {
        "id": "02049",
        "college": "UNIVERSITY OF SAINT LOUIS-TUGUEGARAO"
    },
    {
        "id": "02050",
        "college": "SAINT MARY'S UNIVERSITY OF BAYOMBONG"
    },
    {
        "id": "02051",
        "college": "SAINT PAUL UNIVERSITY PHILIPPINES"
    },
    {
        "id": "02053",
        "college": "MALLIG PLAINS COLLEGES"
    },
    {
        "id": "02055",
        "college": "FL VARGAS COLLEGE-TUGUEGARAO"
    },
    {
        "id": "02057",
        "college": "PHILIPPINE LAW ENFORCEMENT COLLEGE"
    },
    {
        "id": "02061",
        "college": "INTERNATIONAL SCHOOL OF ASIA AND THE PACIFIC"
    },
    {
        "id": "02062",
        "college": "ISABELA COLLEGE OF ARTS AND TECHNOLOGY"
    },
    {
        "id": "02064",
        "college": "AMA COMPUTER COLLEGE, SANTIAGO"
    },
    {
        "id": "02065",
        "college": "CAGAYAN VALLEY COMPUTER AND INFORMATION TECHNOLOGY COLLEGE"
    },
    {
        "id": "02066",
        "college": "JOHN WESLEY COLLEGE"
    },
    {
        "id": "02068",
        "college": "AMA COMPUTER COLLEGE-TUGUEGARAO CITY"
    },
    {
        "id": "02069",
        "college": "SISTECH COLLEGE OF SANTIAGO CITY"
    },
    {
        "id": "02070",
        "college": "SANTIAGO CITY COLLEGES"
    },
    {
        "id": "02071",
        "college": "SAINT FERDINAND COLLEGE-CABAGAN CAMPUS"
    },
    {
        "id": "02074",
        "college": "F.L. VARGAS COLLEGE-ABULUG CAMPUS"
    },
    {
        "id": "02076",
        "college": "METROPOLITAN SCHOOL OF SCIENCE AND TECHNOLOGY"
    },
    {
        "id": "02078",
        "college": "STI COLLEGE-TUGUEGARAO"
    },
    {
        "id": "02081",
        "college": "SIERRA COLLEGE"
    },
    {
        "id": "02082",
        "college": "UNIVERSITY OF PERPETUAL HELP SYSTEM"
    },
    {
        "id": "02083",
        "college": "KING'S COLLEGE OF THE PHILIPPINES-BAMBANG"
    },
    {
        "id": "02084",
        "college": "GLOBAL ACADEMY OF TECHNOLOGY AND ENTREPRENEURSHIP"
    },
    {
        "id": "02085",
        "college": "HGBAQUIRAN COLLEGE"
    },
    {
        "id": "02086",
        "college": "INFANT JESUS MONTESSORI SCHOOL (COLLEGE DEPARTMENT)"
    },
    {
        "id": "02087",
        "college": "MAILA ROSARIO COLLEGES"
    },
    {
        "id": "02088",
        "college": "OUR LADY OF THE PILLAR COLLEGE-CAUAYAN SAN MANUEL BRANCH"
    },
    {
        "id": "02089",
        "college": "NORTHEAST LUZON ADVENTIST COLLEGE"
    },
    {
        "id": "02090",
        "college": "CAGAYAN STATE UNIVERSITY-ANDREWS"
    },
    {
        "id": "02091",
        "college": "ISABELA STATE UNIVERSITY-PALANAN CAMPUS"
    },
    {
        "id": "02092",
        "college": "LA SALETTE OF ROXAS COLLEGE"
    },
    {
        "id": "03001",
        "college": "ANGELES UNIVERSITY FOUNDATION"
    },
    {
        "id": "03003",
        "college": "STO. ROSARIO SAPANG PALAY COLLEGE"
    },
    {
        "id": "03004",
        "college": "BALIUAG UNIVERSITY"
    },
    {
        "id": "03005",
        "college": "BALIUAG MARITIME ACADEMY"
    },
    {
        "id": "03006",
        "college": "BATAAN PENINSULA STATE UNIVERSITY-DINALUPIHAN"
    },
    {
        "id": "03006a",
        "college": "BATAAN PENINSULA STATE UNIVERSITY-ABUCAY"
    },
    {
        "id": "03006b",
        "college": "BATAAN PENINSULA STATE UNIVERSITY-BAGAC"
    },
    {
        "id": "03009",
        "college": "BATAAN HEROES MEMORIAL COLLEGE"
    },
    {
        "id": "03010",
        "college": "BULACAN AGRICULTURAL STATE COLLEGE"
    },
    {
        "id": "03012",
        "college": "BULACAN STATE UNIVERSITY-MAIN"
    },
    {
        "id": "03012a",
        "college": "BULACAN STATE UNIVERSITY-BUSTOS"
    },
    {
        "id": "03012b",
        "college": "BULACAN STATE UNIVERSITY-SAN JOSE DEL MONTE"
    },
    {
        "id": "03012c",
        "college": "BULACAN STATE UNIVERSITY-MENESES"
    },
    {
        "id": "03012d",
        "college": "BULACAN STATE UNIVERSITY-HAGONOY"
    },
    {
        "id": "03013",
        "college": "CAMILING COLLEGES"
    },
    {
        "id": "03014",
        "college": "CIT COLLEGES OF PANIQUI FOUNDATION"
    },
    {
        "id": "03015",
        "college": "CENTRAL LUZON DOCTORS' HOSPITAL EDUCATIONAL INSTITUTION"
    },
    {
        "id": "03016",
        "college": "CENTRAL LUZON COLLEGE OF SCIENCE AND TECHNOLOGY-OLONGAPO CITY"
    },
    {
        "id": "03017",
        "college": "NUEVA ECIJA UNIVERSITY OF SCIENCE AND TECHNOLOGY-MAIN"
    },
    {
        "id": "03018",
        "college": "CENTRAL LUZON STATE UNIVERSITY"
    },
    {
        "id": "03019",
        "college": "CENTRO ESCOLAR UNIVERSITY-MALOLOS CITY"
    },
    {
        "id": "03020",
        "college": "COLEGIO DE SAN PASCUAL BAYLON"
    },
    {
        "id": "03021",
        "college": "COLLEGE OF THE HOLY SPIRIT OF TARLAC"
    },
    {
        "id": "03022",
        "college": "COLLEGE OF THE IMMACULATE CONCEPTION"
    },
    {
        "id": "03023",
        "college": "CORE GATEWAY COLLEGE"
    },
    {
        "id": "03024",
        "college": "COLUMBAN COLLEGE-OLONGAPO CITY"
    },
    {
        "id": "03025",
        "college": "COLLEGE FOR RESEARCH AND TECHNOLOGY-CABANATUAN CITY"
    },
    {
        "id": "03027",
        "college": "WORLD CITI COLLEGES, GUIMBA CAMPUS"
    },
    {
        "id": "03028",
        "college": "DIVINA PASTORA COLLEGE"
    },
    {
        "id": "03029",
        "college": "DOMINICAN COLLEGE OF TARLAC"
    },
    {
        "id": "03030",
        "college": "DON HONORIO VENTURA TECHNOLOGICAL STATE UNIVERSITY-MAIN"
    },
    {
        "id": "03030a",
        "college": "DON HONORIO VENTURA TECHNOLOGICAL STATE UNIVERSITY-MEXICO"
    },
    {
        "id": "03030b",
        "college": "DON HONORIO VENTURA TECHNOLOGICAL STATE UNIVERSITY-PORAC"
    },
    {
        "id": "03030c",
        "college": "DON HONORIO VENTURA TECHNOLOGICAL STATE UNIVERSITY-STO.THOMAS"
    },
    {
        "id": "03031",
        "college": "DR. GLORIA D. LACSON FOUNDATION COLLEGES - NUEVA ECIJA"
    },
    {
        "id": "03033",
        "college": "DR. YANGA'S COLLEGES"
    },
    {
        "id": "03037",
        "college": "GENERAL DE JESUS COLLEGE"
    },
    {
        "id": "03039",
        "college": "THE GOOD SAMARITAN COLLEGES"
    },
    {
        "id": "03040",
        "college": "GUAGUA NATIONAL COLLEGES"
    },
    {
        "id": "03042",
        "college": "HOLY ANGEL UNIVERSITY"
    },
    {
        "id": "03043",
        "college": "HOLY CROSS COLLEGE-NUEVA ECIJA"
    },
    {
        "id": "03044",
        "college": "HOLY CROSS COLLEGE-PAMPANGA"
    },
    {
        "id": "03045",
        "college": "IMMACULATE CONCEPTION MAJOR SEMINARY"
    },
    {
        "id": "03046",
        "college": "INTERWORLD COLLEGE OF TECHNOLOGY FOUNDATION-TARLAC"
    },
    {
        "id": "03047",
        "college": "JESUS IS LORD COLLEGES FOUNDATION"
    },
    {
        "id": "03048",
        "college": "JOSE C. FELICIANO COLLEGE FOUNDATION"
    },
    {
        "id": "03049",
        "college": "LOURDES COLLEGE OF BULACAN"
    },
    {
        "id": "03051",
        "college": "MAGSAYSAY MEMORIAL COLLEGE"
    },
    {
        "id": "03052",
        "college": "MANUEL V. GALLEGO FOUNDATION COLLEGES"
    },
    {
        "id": "03053",
        "college": "MARIA ASSUMPTA SEMINARY"
    },
    {
        "id": "03056",
        "college": "METRO SUBIC COLLEGES"
    },
    {
        "id": "03057",
        "college": "MEYCAUAYAN COLLEGE"
    },
    {
        "id": "03059",
        "college": "MICROCITY COLLEGE OF BUSINESS AND TECHNOLOGY"
    },
    {
        "id": "03060",
        "college": "MIDWAY COLLEGES, INC. (FORMERLY: MIDWAY MARITIME FOUNDATION)"
    },
    {
        "id": "03061",
        "college": "MONDRIAAN AURA COLLEGE"
    },
    {
        "id": "03062",
        "college": "MOTHER OF GOOD COUNSEL SEMINARY"
    },
    {
        "id": "03064",
        "college": "MT. CARMEL COLLEGE"
    },
    {
        "id": "03065",
        "college": "NAZARENUS COLLEGE AND HOSPITAL FOUNDATION"
    },
    {
        "id": "03068",
        "college": "NUEVA ECIJA DOCTORS' COLLEGES"
    },
    {
        "id": "03070",
        "college": "CARTHEL SCIENCE EDUCATIONAL FOUNDATION"
    },
    {
        "id": "03072",
        "college": "OSIAS COLLEGES"
    },
    {
        "id": "03073",
        "college": "OUR LADY OF PEACE COLLEGE SEMINARY"
    },
    {
        "id": "03074",
        "college": "ARAULLO UNIVERSITY"
    },
    {
        "id": "03075",
        "college": "PAMPANGA STATE AGRICULTURAL UNIVERSITY"
    },
    {
        "id": "03076",
        "college": "PAMPANGA COLLEGES"
    },
    {
        "id": "03079",
        "college": "PHILIPPINE STATE COLLEGE OF AERONAUTICS-PAMPANGA EXTENSION"
    },
    {
        "id": "03080",
        "college": "POLYTECHNIC UNIVERSITY OF THE PHILIPPINES-MARIVELES"
    },
    {
        "id": "03081",
        "college": "PRESIDENT RAMON MAGSAYSAY STATE UNIVERSITY-MAIN"
    },
    {
        "id": "03081a",
        "college": "PRESIDENT RAMON MAGSAYSAY STATE UNIVERSITY-BOTOLAN"
    },
    {
        "id": "03081b",
        "college": "PRESIDENT RAMON MAGSAYSAY STATE UNIVERSITY-CANDELARIA"
    },
    {
        "id": "03081c",
        "college": "PRESIDENT RAMON MAGSAYSAY STATE UNIVERSITY-CASTILLEJOS"
    },
    {
        "id": "03081d",
        "college": "PRESIDENT RAMON MAGSAYSAY STATE UNIVERSITY-MASINLOC"
    },
    {
        "id": "03081e",
        "college": "PRESIDENT RAMON MAGSAYSAY STATE UNIVERSITY-STA. CRUZ"
    },
    {
        "id": "03082",
        "college": "LA CONSOLACION UNIVERSITY PHILIPPINES"
    },
    {
        "id": "03083",
        "college": "REPUBLIC CENTRAL COLLEGES"
    },
    {
        "id": "03085",
        "college": "NUEVA ECIJA UNIVERSITY OF SCIENCE AND TECHNOLOGY-SEBANI ESTATE AGRICULTURAL COLLEGE"
    },
    {
        "id": "03085b",
        "college": "NUEVA ECIJA UNIVERSITY OF SCIENCE AND TECHNOLOGY-ATATE"
    },
    {
        "id": "03085c",
        "college": "NUEVA ECIJA UNIVERSITY OF SCIENCE AND TECHNOLOGY-FORT MAGSAYSAY"
    },
    {
        "id": "03085d",
        "college": "NUEVA ECIJA UNIVERSITY OF SCIENCE AND TECHNOLOGY-SAN ISIDRO CAMPUS"
    },
    {
        "id": "03085e",
        "college": "NUEVA ECIJA UNIVERSITY OF SCIENCE AND TECHNOLOGY-SUMACAB CAMPUS"
    },
    {
        "id": "03085f",
        "college": "NUEVA ECIJA UNIVERSITY OF SCIENCE AND TECHNOLOGY-PE\u00d1ARANDA"
    },
    {
        "id": "03085g",
        "college": "NUEVA ECIJA UNIVERSITY OF SCIENCE AND TECHNOLOGY-GAPAN CITY CAMPUS"
    },
    {
        "id": "03085h",
        "college": "NUEVA ECIJA UNIVERSITY OF SCIENCE AND TECHNOLOGY-TALAVERA"
    },
    {
        "id": "03085i",
        "college": "NUEVA ECIJA UNIVERSITY OF SCIENCE AND TECHNOLOGY-SAN LEONARDO"
    },
    {
        "id": "03085j",
        "college": "NUEVA ECIJA UNIVERSITY OF SCIENCE AND TECHNOLOGY-CARRANGLAN"
    },
    {
        "id": "03085k",
        "college": "NUEVA ECIJA UNIVERSITY OF SCIENCE AND TECHNOLOGY-SAN ANTONIO CAMPUS"
    },
    {
        "id": "03086",
        "college": "SAINT ANTHONY COLLEGE OF TECHNOLOGY"
    },
    {
        "id": "03088",
        "college": "SAINT MARY'S COLLEGE OF MEYCAUAYAN"
    },
    {
        "id": "03091",
        "college": "ST. PAUL UNIVERSITY AT SAN MIGUEL"
    },
    {
        "id": "03092",
        "college": "SAN JOSE CHRISTIAN COLLEGES"
    },
    {
        "id": "03093",
        "college": "SOMASCAN FATHERS SEMINARY"
    },
    {
        "id": "03095",
        "college": "STI COLLEGE-CITY OF TARLAC"
    },
    {
        "id": "03096",
        "college": "SYSTEMS PLUS COLLEGE FOUNDATION"
    },
    {
        "id": "03097",
        "college": "TARLAC AGRICULTURAL UNIVERSITY"
    },
    {
        "id": "03098",
        "college": "TARLAC STATE UNIVERSITY"
    },
    {
        "id": "03099",
        "college": "TOMAS DEL ROSARIO COLLEGE"
    },
    {
        "id": "03100",
        "college": "UNIVERSITY OF THE ASSUMPTION"
    },
    {
        "id": "03104",
        "college": "WESLEYAN UNIVERSITY-PHILIPPINES (CABANATUAN)"
    },
    {
        "id": "03105",
        "college": "PRESIDENT RAMON MAGSAYSAY STATE UNIVERSITY-SAN MARCELINO"
    },
    {
        "id": "03108",
        "college": "BATAAN PENINSULA STATE UNIVERSITY-ORANI"
    },
    {
        "id": "03111",
        "college": "INTERWORLD COLLEGES FOUNDATION - PANIQUI"
    },
    {
        "id": "03113",
        "college": "LA FORTUNA COLLEGE"
    },
    {
        "id": "03115",
        "college": "STI COLLEGE-CITY OF SAN FERNANDO"
    },
    {
        "id": "03116",
        "college": "STI COLLEGE-ANGELES CITY"
    },
    {
        "id": "03119",
        "college": "STI COLLEGE-MEYCAUAYAN"
    },
    {
        "id": "03120",
        "college": "STI COLLEGE-MALOLOS"
    },
    {
        "id": "03125",
        "college": "UNITED SCHOOL OF SCIENCE AND TECHNOLOGY COLLEGES"
    },
    {
        "id": "03127",
        "college": "CONCEPCION HOLY CROSS COLLEGE"
    },
    {
        "id": "03128",
        "college": "NORTHERN ZAMBALES COLLEGE"
    },
    {
        "id": "03129",
        "college": "COLUMBAN COLLEGE-STA. CRUZ, ZAMBALES"
    },
    {
        "id": "03131",
        "college": "COLLEGE OF SAINT LAWRENCE"
    },
    {
        "id": "03132",
        "college": "SACT MUTIEN COLLEGE"
    },
    {
        "id": "03133",
        "college": "FERNANDEZ COLLEGE OF ARTS AND TECHNOLOGY"
    },
    {
        "id": "03134",
        "college": "MICRO ASIA COLLEGE OF SCIENCE AND TECHNOLOGY"
    },
    {
        "id": "03135",
        "college": "SIENNA COLLEGE OF SAN JOSE"
    },
    {
        "id": "03141",
        "college": "BATAAN PENINSULA STATE UNIVERSITY"
    },
    {
        "id": "03142",
        "college": "AMA COMPUTER COLLEGE-CABANATUAN CITY"
    },
    {
        "id": "03144",
        "college": "COMTEQ COMPUTER AND BUSINESS COLLEGE"
    },
    {
        "id": "03149",
        "college": "GORDON COLLEGE"
    },
    {
        "id": "03151",
        "college": "EASTWOODS PROFESSIONAL COLLEGE OF SCIENCE AND TECHNOLOGY"
    },
    {
        "id": "03152",
        "college": "AMA COMPUTER COLLEGE-MALOLOS"
    },
    {
        "id": "03153",
        "college": "AMA COMPUTER COLLEGE-SAN FERNANDO, PAMPANGA"
    },
    {
        "id": "03157",
        "college": "LIMAY POLYTECHNIC COLLEGE"
    },
    {
        "id": "03159",
        "college": "MARITIME ACADEMY OF ASIA AND THE PACIFIC"
    },
    {
        "id": "03160",
        "college": "SAINT JOSEPH COLLEGE OF BULACAN"
    },
    {
        "id": "03162",
        "college": "AMA COMPUTER COLLEGE-TARLAC CITY"
    },
    {
        "id": "03163",
        "college": "FUNDAMENTAL BAPTIST COLLEGE FOR ASIANS"
    },
    {
        "id": "03165",
        "college": "ST. PAUL COLLEGES FOUNDATION-PANIQUI, TARLAC"
    },
    {
        "id": "03166",
        "college": "ABE INTERNATIONAL COLLEGE OF BUSINESS AND ECONOMICS-CABANATUAN"
    },
    {
        "id": "03167",
        "college": "AMA COMPUTER COLLEGE-ANGELES CITY"
    },
    {
        "id": "03168",
        "college": "ASIA PACIFIC COLLEGE OF ADVANCED STUDIES"
    },
    {
        "id": "03169",
        "college": "COLLEGE OF MARY IMMACULATE OF PANDI, BULACAN"
    },
    {
        "id": "03171",
        "college": "ST. MARY'S COLLEGE OF BALIUAG"
    },
    {
        "id": "03172",
        "college": "ST. AUGUSTINE COLLEGES FOUNDATION, INC."
    },
    {
        "id": "03175",
        "college": "SAINT ROSE COLLEGE EDUCATIONAL FOUNDATION"
    },
    {
        "id": "03177",
        "college": "ABE INTERNATIONAL COLLEGE OF BUSINESS AND ACCOUNTANCY"
    },
    {
        "id": "03178",
        "college": "AMA COMPUTER COLLEGE-OLONGAPO CITY"
    },
    {
        "id": "03179",
        "college": "LA CONCEPCION COLLEGE"
    },
    {
        "id": "03180",
        "college": "COLEGIO DE SAN GABRIEL ARCANGEL"
    },
    {
        "id": "03182",
        "college": "MARY THE QUEEN COLLEGE-PAMPANGA"
    },
    {
        "id": "03184",
        "college": "ECUMENICAL CHRISTIAN COLLEGE"
    },
    {
        "id": "03187",
        "college": "MOUNT CARMEL COLLEGE OF CASIGURAN"
    },
    {
        "id": "03188",
        "college": "STI COLLEGE-STA. MARIA"
    },
    {
        "id": "03189",
        "college": "STI COLLEGE-BALAGTAS"
    },
    {
        "id": "03190",
        "college": "LYCEUM OF SUBIC BAY"
    },
    {
        "id": "03192",
        "college": "KOLEHIYO NG SUBIC"
    },
    {
        "id": "03194",
        "college": "FIRST CITY PROVIDENTIAL COLLEGE"
    },
    {
        "id": "03195",
        "college": "COLLEGE OF THE MOST HOLY TRINITY"
    },
    {
        "id": "03196",
        "college": "ACADEMIA DE SAN LORENZO DEMA ALA"
    },
    {
        "id": "03197",
        "college": "EDUARDO L. JOSON MEMORIAL COLLEGE"
    },
    {
        "id": "03198",
        "college": "THE MANILA TIMES COLLEGE OF SUBIC"
    },
    {
        "id": "03199",
        "college": "ST. JOSEPH COLLEGE-OLONGAPO"
    },
    {
        "id": "03201",
        "college": "SAINT MARY'S ANGELS COLLEGE OF PAMPANGA"
    },
    {
        "id": "03202",
        "college": "ST. NICOLAS COLLEGE OF BUSINESS AND TECHNOLOGY"
    },
    {
        "id": "03203",
        "college": "DR. GLORIA D. LACSON FOUNDATION COLLEGES-CABANATUAN CITY"
    },
    {
        "id": "03205",
        "college": "COLLEGE OF OUR LADY OF MT. CARMEL (PAMPANGA)"
    },
    {
        "id": "03206",
        "college": "CENTRAL LUZON COLLEGE OF SCIENCE AND TECHNOLOGY-CITY OF SAN FERNANDO (PAMPANGA)"
    },
    {
        "id": "03207",
        "college": "COLEGIO DE SAN JUAN DE LETRAN-ABUCAY"
    },
    {
        "id": "03208",
        "college": "COLLEGE OF SUBIC MONTESSORI-SUBIC BAY"
    },
    {
        "id": "03209",
        "college": "STI COLLEGE-BALIUAG"
    },
    {
        "id": "03211",
        "college": "ACLC COLLEGE OF MEYCAUAYAN"
    },
    {
        "id": "03212",
        "college": "COLEGIO DE CALUMPIT"
    },
    {
        "id": "03214",
        "college": "GERONA JUNIOR COLLEGE"
    },
    {
        "id": "03216",
        "college": "HOLY ROSARY COLLEGES FOUNDATION"
    },
    {
        "id": "03218",
        "college": "OUR LADY OF MANAOAG MONTESSORI COLLEGE"
    },
    {
        "id": "03220",
        "college": "PHILIPPINE REHABILITATION INSTITUTE FOUNDATION-GUAGUA"
    },
    {
        "id": "03221",
        "college": "ST. JOSEPH'S COLLEGE OF BALANGA CITY"
    },
    {
        "id": "03223",
        "college": "SUBIC BAY COLLEGES"
    },
    {
        "id": "03226",
        "college": "MATER REDEMPTORIS COLLEGE OF SAN JOSE CITY"
    },
    {
        "id": "03227",
        "college": "MEGABYTE COLLEGE, INC."
    },
    {
        "id": "03228",
        "college": "BATAAN PENINSULA STATE UNIVERSITY-BALANGA"
    },
    {
        "id": "03229",
        "college": "BULACAN AGRICULTURAL STATE COLLEGE-DO\u00d1A REMEDIOS TRINIDAD"
    },
    {
        "id": "03230",
        "college": "PHILIPPINE WOMEN`S UNIVERSITY CAREER DEVELOPMENT AND CONTINUING EDUCATION CENTER-BATAAN"
    },
    {
        "id": "03231",
        "college": "CENTRO COLEGIO DE TARLAC"
    },
    {
        "id": "03232",
        "college": "PHILIPPINE WOMEN`S UNIVERSITY CAREER DEVELOPMENT AND CONTINUING EDUCATION CENTER - TARLAC"
    },
    {
        "id": "03233",
        "college": "LA VERDAD CHRISTIAN COLLEGE"
    },
    {
        "id": "03234",
        "college": "ST. BENILDE CENTER FOR GLOBAL COMPETENCE"
    },
    {
        "id": "03235",
        "college": "MARIAN COLLEGE OF BALIUAG"
    },
    {
        "id": "03236",
        "college": "MABALACAT CITY COLLEGE"
    },
    {
        "id": "03237",
        "college": "NORZAGARAY COLLEGE"
    },
    {
        "id": "03238",
        "college": "POLYTECHNIC COLLEGE OF THE CITY OF MEYCAUAYAN"
    },
    {
        "id": "03241",
        "college": "ACLC COLLEGE OF BALANGA"
    },
    {
        "id": "03242",
        "college": "ACLC COLLEGE-BALIUAG"
    },
    {
        "id": "03245",
        "college": "LICEO DE PULILAN COLLEGES"
    },
    {
        "id": "03246",
        "college": "ACLC COLLEGE OF GAPAN"
    },
    {
        "id": "03247",
        "college": "OUR LADY OF SACRED HEART COLLEGE OF GUIMBA"
    },
    {
        "id": "03248",
        "college": "ACLC COLLEGE OF APALIT"
    },
    {
        "id": "03249",
        "college": "CITY COLLEGE OF SAN FERNANDO"
    },
    {
        "id": "03250",
        "college": "BALIWAG POLYTECHNIC COLLEGE"
    },
    {
        "id": "03251",
        "college": "POLYTECHNIC COLLEGE OF BOTOLAN"
    },
    {
        "id": "03252",
        "college": "PAMBAYANG DALUBHASAAN NG MARILAO"
    },
    {
        "id": "03254",
        "college": "TARLAC CHRISTIAN COLLEGES"
    },
    {
        "id": "03256",
        "college": "NEW ERA UNIVERSITY-PAMPANGA"
    },
    {
        "id": "03257",
        "college": "SANTA RITA COLLEGE OF PAMPANGA"
    },
    {
        "id": "03258",
        "college": "LYCEUM OF WESTERN LUZON - ZAMBALES"
    },
    {
        "id": "03260",
        "college": "AURORA POLYTECHNIC COLLEGE"
    },
    {
        "id": "03261",
        "college": "SJDM CORNERSTONE COLLEGE"
    },
    {
        "id": "03262",
        "college": "STI COLLEGE SAN JOSE"
    },
    {
        "id": "03263",
        "college": "RCC COLEGIO DE SAN RAFAEL"
    },
    {
        "id": "03264",
        "college": "COLEGIO DE SEBASTIAN-PAMPANGA"
    },
    {
        "id": "03265",
        "college": "CLARK COLLEGE OF SCIENCE AND TECHNOLOGY"
    },
    {
        "id": "03266",
        "college": "AMA COMPUTER LEARNING CENTER COLLEGE OF MABALACAT"
    },
    {
        "id": "03267",
        "college": "COLLEGE OF THE OUR LADY OF MERCY OF PULILAN FOUNDATION"
    },
    {
        "id": "03268",
        "college": "GUAGUA COMMUNITY COLLEGE"
    },
    {
        "id": "03269",
        "college": "IMMACULATE CONCEPTION I-COLLEGE OF ARTS AND TECHNOLOGY, INC."
    },
    {
        "id": "03271",
        "college": "CITY COLLEGE OF ANGELES"
    },
    {
        "id": "03272",
        "college": "JOCSON COLLEGE"
    },
    {
        "id": "03275",
        "college": "ACLC COLLEGE OF STA. MARIA"
    },
    {
        "id": "03276",
        "college": "KOLEHIYO NG GUIGUINTO"
    },
    {
        "id": "03277",
        "college": "LYCEUM OF THE EAST-AURORA"
    },
    {
        "id": "03279",
        "college": "BESTLINK COLLEGE OF THE PHILIPPINES-BULACAN"
    },
    {
        "id": "03280",
        "college": "BULACAN POLYTECHNIC COLLEGE"
    },
    {
        "id": "03281",
        "college": "ERHARD SCIENCE COLLEGE-BULACAN"
    },
    {
        "id": "03282",
        "college": "GOLDEN VALLEY COLLEGES"
    },
    {
        "id": "03283",
        "college": "OUR LADY OF FATIMA UNIVERSITY-PAMPANGA"
    },
    {
        "id": "03286",
        "college": "ASIAN INSTITUTE OF COMPUTER STUDIES-CENTRAL"
    },
    {
        "id": "03287",
        "college": "COLLEGES OF ADVANCE TECHNOLOGY AND MANAGEMENT OF THE PHILIPPINES"
    },
    {
        "id": "03288",
        "college": "EXACT COLLEGES OF ASIA"
    },
    {
        "id": "03289",
        "college": "ST. ELIZABETH GLOBAL SKILLS INSTITUTE"
    },
    {
        "id": "03290",
        "college": "ST. THOMAS MORE COLLEGE-CLARK"
    },
    {
        "id": "03291",
        "college": "EMMANUEL SYSTEM COLLEGE OF BULACAN"
    },
    {
        "id": "03292",
        "college": "ACCESS MEYCAUAYAN BULACAN COMPUTER AND TECHNICAL COLLEGES"
    },
    {
        "id": "03293",
        "college": "RICHWELL COLLEGES"
    },
    {
        "id": "03294",
        "college": "COLLEGE OF SUBIC MONTESORRI-DINALUPIHAN"
    },
    {
        "id": "03295",
        "college": "ACLC COLLEGE OF MALOLOS, INC."
    },
    {
        "id": "03296",
        "college": "UNIVERSITY OF NUEVA CACERES - BATAAN"
    },
    {
        "id": "03297",
        "college": "GOLDEN OLYMPUS COLLEGE"
    },
    {
        "id": "03300",
        "college": "OLRA COLLEGE FOUNDATION"
    },
    {
        "id": "04001",
        "college": "ABADA COLLEGE"
    },
    {
        "id": "04002",
        "college": "ACTS COMPUTER COLLEGE"
    },
    {
        "id": "04004",
        "college": "BATANGAS STATE UNIVERSITY-NASUGBU"
    },
    {
        "id": "04005",
        "college": "ASIA-PACIFIC NAZARENE THEOLOGICAL SEMINARY"
    },
    {
        "id": "04006",
        "college": "AURORA STATE COLLEGE OF TECHNOLOGY"
    },
    {
        "id": "04006a",
        "college": "AURORA STATE COLLEGE OF TECHNOLOGY-BAZAL"
    },
    {
        "id": "04006b",
        "college": "AURORA STATE COLLEGE OF TECHNOLOGY-CASIGURAN"
    },
    {
        "id": "04007",
        "college": "BALIAN COMMUNITY COLLEGE"
    },
    {
        "id": "04008",
        "college": "CALAUAG CENTRAL COLLEGE"
    },
    {
        "id": "04009",
        "college": "CANOSSA COLLEGE"
    },
    {
        "id": "04010",
        "college": "CAVITE STATE UNIVERSITY-ROSARIO CAMPUS"
    },
    {
        "id": "04011",
        "college": "CAVITE STATE UNIVERSITY-NAIC CAMPUS"
    },
    {
        "id": "04014",
        "college": "COLEGIO DE LOS BA\u00d1OS"
    },
    {
        "id": "04015",
        "college": "COLEGIO DE SAN JUAN DE LETRAN-CALAMBA"
    },
    {
        "id": "04016",
        "college": "COLEGIO DE SAN SEBASTIAN-SABLAYAN"
    },
    {
        "id": "04019",
        "college": "DE LA SALLE - LIPA"
    },
    {
        "id": "04020",
        "college": "DEAF EVANGELISTIC ALLIANCE FOUNDATION INC. SCHOOL"
    },
    {
        "id": "04021",
        "college": "DIVINE WORD COLLEGE OF CALAPAN"
    },
    {
        "id": "04022",
        "college": "DIVINE WORD COLLEGE OF SAN JOSE"
    },
    {
        "id": "04023",
        "college": "DIVINE WORD SEMINARY"
    },
    {
        "id": "04024",
        "college": "DE LA SALLE UNIVERSITY-DASMARI\u00d1AS"
    },
    {
        "id": "04025",
        "college": "DE LA SALLE HEALTH SCIENCES INSTITUTE"
    },
    {
        "id": "04026",
        "college": "DON BOSCO COLLEGE-CANLUBANG"
    },
    {
        "id": "04027",
        "college": "CAVITE STATE UNIVERSITY-MAIN"
    },
    {
        "id": "04028",
        "college": "PAETE SCIENCE AND BUSINESS COLLEGE"
    },
    {
        "id": "04029",
        "college": "EASTERN MINDORO COLLEGE"
    },
    {
        "id": "04030",
        "college": "EMA EMITS COLLEGE PHILIPPINES"
    },
    {
        "id": "04031",
        "college": "EASTERN QUEZON COLLEGE"
    },
    {
        "id": "04032",
        "college": "EASTERN TAYABAS COLLEGE"
    },
    {
        "id": "04033",
        "college": "GOLDEN GATE COLLEGES"
    },
    {
        "id": "04034",
        "college": "GRACE MISSION COLLEGE"
    },
    {
        "id": "04035",
        "college": "HARRIS MEMORIAL COLLEGE"
    },
    {
        "id": "04037",
        "college": "HOLY TRINITY UNIVERSITY"
    },
    {
        "id": "04039",
        "college": "IMMACULATE CONCEPTION COLLEGE-BALAYAN"
    },
    {
        "id": "04040",
        "college": "ST. MARY'S COLLEGE OF MARINDUQUE"
    },
    {
        "id": "04041",
        "college": "IMUS INSTITUTE OF SCIENCE AND TECHNOLOGY"
    },
    {
        "id": "04042",
        "college": "ICCT COLLEGES FOUNDATION"
    },
    {
        "id": "04043",
        "college": "DR. FRANCISCO L. CALINGASAN MEMORIAL COLLEGES FOUNDATION"
    },
    {
        "id": "04044",
        "college": "LAGUNA COLLEGE"
    },
    {
        "id": "04045",
        "college": "LAGUNA STATE POLYTECHNIC UNIVERSITY-STA. CRUZ"
    },
    {
        "id": "04046",
        "college": "LAGUNA COLLEGE OF BUSINESS AND ARTS"
    },
    {
        "id": "04047",
        "college": "LAGUNA NORTHWESTERN COLLEGE"
    },
    {
        "id": "04048",
        "college": "LAGUNA STATE POLYTECHNIC UNIVERSITY-SINILOAN"
    },
    {
        "id": "04049",
        "college": "LEON GUINTO MEMORIAL COLLEGE"
    },
    {
        "id": "04050",
        "college": "LIPA CITY COLLEGES"
    },
    {
        "id": "04051",
        "college": "LAGUNA STATE POLYTECHNIC UNIVERSITY-LOS BA\u00d1OS"
    },
    {
        "id": "04052",
        "college": "LOYOLA COLLEGE OF CULION"
    },
    {
        "id": "04053",
        "college": "LUNA GOCO COLLEGES-CALAPAN"
    },
    {
        "id": "04054",
        "college": "LYCEUM OF THE PHILIPPINES UNIVERSITY-BATANGAS"
    },
    {
        "id": "04056",
        "college": "MANUEL S. ENVERGA UNIVERSITY FOUNDATION-LUCENA"
    },
    {
        "id": "04057",
        "college": "MARCELINO FULE MEMORIAL COLLEGE"
    },
    {
        "id": "04058",
        "college": "MARINDUQUE STATE COLLEGE-MAIN CAMPUS"
    },
    {
        "id": "04059",
        "college": "CALAYAN EDUCATIONAL FOUNDATION"
    },
    {
        "id": "04060",
        "college": "MINDORO STATE COLLEGE OF AGRICULTURE AND TECHNOLOGY-MAIN CAMPUS"
    },
    {
        "id": "04062",
        "college": "MOUNT CARMEL COLLEGE-BALER"
    },
    {
        "id": "04063",
        "college": "MARINDUQUE STATE COLLEGE-TORRIJOS CAMPUS"
    },
    {
        "id": "04064",
        "college": "MANUEL S. ENVERGA UNIVERSITY FOUNDATION-CANDELARIA"
    },
    {
        "id": "04065",
        "college": "MANUEL S. ENVERGA UNIVERSITY FOUNDATION-CATANAUAN"
    },
    {
        "id": "04067",
        "college": "NATIONAL COLLEGE OF BUSINESS AND ARTS-TAYTAY"
    },
    {
        "id": "04068",
        "college": "NORTHERN QUEZON COLLEGE"
    },
    {
        "id": "04069",
        "college": "OCCIDENTAL MINDORO STATE COLLEGE"
    },
    {
        "id": "04070",
        "college": "OUR LADY OF LOURDES SEMINARY"
    },
    {
        "id": "04071",
        "college": "BATANGAS STATE UNIVERSITY-MAIN"
    },
    {
        "id": "04071a",
        "college": "BATANGAS STATE UNIVERSITY-BALAYAN"
    },
    {
        "id": "04071c",
        "college": "BATANGAS STATE UNIVERSITY-LIPA CITY"
    },
    {
        "id": "04071d",
        "college": "BATANGAS STATE UNIVERSITY-LOBO"
    },
    {
        "id": "04071f",
        "college": "BATANGAS STATE UNIVERSITY-ROSARIO"
    },
    {
        "id": "04071g",
        "college": "BATANGAS STATE UNIVERSITY-SAN JUAN"
    },
    {
        "id": "04073",
        "college": "WESTERN PHILIPPINES UNIVERSITY"
    },
    {
        "id": "04073a",
        "college": "WESTERN PHILIPPINES UNIVERSITY-EL NIDO"
    },
    {
        "id": "04073b",
        "college": "WESTERN PHILIPPINES UNIVERSITY-BUSUANGA"
    },
    {
        "id": "04073c",
        "college": "WESTERN PHILIPPINES UNIVERSITY-CULION"
    },
    {
        "id": "04073d",
        "college": "WESTERN PHILIPPINES UNIVERSITY-QUEZON"
    },
    {
        "id": "04073e",
        "college": "WESTERN PHILIPPINES UNIVERSITY-RIO TUBA"
    },
    {
        "id": "04074",
        "college": "PALAWAN POLYTECHNIC COLLEGE"
    },
    {
        "id": "04075",
        "college": "PALAWAN STATE UNIVERSITY"
    },
    {
        "id": "04075a",
        "college": "PALAWAN STATE UNIVERSITY-NARRA"
    },
    {
        "id": "04075b",
        "college": "PALAWAN STATE UNIVERSITY-DUMARAN"
    },
    {
        "id": "04075c",
        "college": "PALAWAN STATE UNIVERSITY- BALABAC"
    },
    {
        "id": "04075d",
        "college": "PALAWAN STATE UNIVERSITY-BATARAZA"
    },
    {
        "id": "04075e",
        "college": "PALAWAN STATE UNIVERSITY-SOFRONIO ESPA\u00d1OLA"
    },
    {
        "id": "04076",
        "college": "UNIVERSITY OF PERPETUAL HELP SYSTEM-LAGUNA"
    },
    {
        "id": "04077",
        "college": "UNIVERSITY OF PERPETUAL HELP SYSTEM-DR. JOSE G. TAMAYO MEDICAL UNIVERSITY"
    },
    {
        "id": "04079",
        "college": "ADVENTIST UNIVERSITY OF THE PHILIPPINES"
    },
    {
        "id": "04080",
        "college": "PHILIPPINE NORMAL UNIVERSITY-LOPEZ"
    },
    {
        "id": "04081",
        "college": "PTS COLLEGE AND ADVANCED STUDIES"
    },
    {
        "id": "04082",
        "college": "PHILIPPINE STATE COLLEGE OF AERONAUTICS-FERNANDO AIR BASE"
    },
    {
        "id": "04084",
        "college": "POLYTECHNIC UNIVERSITY OF THE PHILIPPINES-LOPEZ"
    },
    {
        "id": "04085",
        "college": "POLYTECHNIC UNIVERSITY OF THE PHILIPPINES-MARAGONDON"
    },
    {
        "id": "04086",
        "college": "POLYTECHNIC UNIVERSITY OF THE PHILIPPINES-UNISAN"
    },
    {
        "id": "04087",
        "college": "QUEZONIAN EDUCATIONAL COLLEGE"
    },
    {
        "id": "04088",
        "college": "RIZAL COLLEGE OF TAAL"
    },
    {
        "id": "04089",
        "college": "UNIVERSITY OF RIZAL SYSTEM-TANAY"
    },
    {
        "id": "04090",
        "college": "RIZAL COLLEGE OF LAGUNA"
    },
    {
        "id": "04091",
        "college": "UNIVERSITY OF RIZAL SYSTEM-MORONG"
    },
    {
        "id": "04093",
        "college": "ROMBLON STATE UNIVERSITY-SAN ANDRES CAMPUS"
    },
    {
        "id": "04094",
        "college": "ROMBLON STATE UNIVERSITY-MAIN"
    },
    {
        "id": "04095",
        "college": "ROOSEVELT COLLEGE-CAINTA"
    },
    {
        "id": "04097",
        "college": "SACRED HEART COLLEGE"
    },
    {
        "id": "04099",
        "college": "ST. ANNE COLLEGE LUCENA"
    },
    {
        "id": "04100",
        "college": "SAINT AUGUSTINE SEMINARY"
    },
    {
        "id": "04101",
        "college": "ST. BRIDGET COLLEGE"
    },
    {
        "id": "04102",
        "college": "ST. FRANCIS DE SALES MAJOR SEMINARY"
    },
    {
        "id": "04104",
        "college": "ST. JOSEPH COLLEGE-CAVITE CITY"
    },
    {
        "id": "04105",
        "college": "ST. LOUIS ANNE COLLEGES"
    },
    {
        "id": "04106",
        "college": "SAINT MICHAEL'S COLLEGE OF LAGUNA"
    },
    {
        "id": "04107",
        "college": "SAINT PAUL SEMINARY"
    },
    {
        "id": "04108",
        "college": "ST. PETER'S COLLEGE SEMINARY"
    },
    {
        "id": "04109",
        "college": "SAN ANTONIO DE PADUA COLLEGE"
    },
    {
        "id": "04110",
        "college": "SAN FRANCISCO JAVIER COLLEGE"
    },
    {
        "id": "04111",
        "college": "SAN ILDEFONSO COLLEGE"
    },
    {
        "id": "04113",
        "college": "LAGUNA STATE POLYTECHNIC UNIVERSITY-SAN PABLO CITY"
    },
    {
        "id": "04114",
        "college": "SAN PABLO COLLEGES"
    },
    {
        "id": "04115",
        "college": "SAN PEDRO COLLEGE OF BUSINESS ADMINISTRATION"
    },
    {
        "id": "04116",
        "college": "SAN SEBASTIAN COLLEGE-RECOLETOS DE CAVITE"
    },
    {
        "id": "04117",
        "college": "SANTA CRUZ INSTITUTE-MARINDUQUE"
    },
    {
        "id": "04118",
        "college": "SEMINARIO DE SAN JOSE"
    },
    {
        "id": "04119",
        "college": "SIENA COLLEGE OF TAYTAY"
    },
    {
        "id": "04120",
        "college": "SOUTHEAST ASIA INTERDISCIPLINARY DEVELOPMENT INSTITUTE"
    },
    {
        "id": "04121",
        "college": "SOUTHERN LUZON STATE UNIVERSITY"
    },
    {
        "id": "04123",
        "college": "TANAUAN INSTITUTE"
    },
    {
        "id": "04124",
        "college": "TAYABAS WESTERN ACADEMY"
    },
    {
        "id": "04125",
        "college": "TOMAS CLAUDIO COLLEGES"
    },
    {
        "id": "04126",
        "college": "TECHNOLOGICAL UNIVERSITY OF THE PHILIPPINES-CAVITE"
    },
    {
        "id": "04127",
        "college": "UNCIANO COLLEGES"
    },
    {
        "id": "04128",
        "college": "UNION COLLEGE OF LAGUNA"
    },
    {
        "id": "04129",
        "college": "UNIVERSITY OF THE PHILIPPINES-LOS BA\u00d1OS"
    },
    {
        "id": "04130",
        "college": "WESTERN COLLEGES"
    },
    {
        "id": "04131",
        "college": "UNIVERSITY OF BATANGAS"
    },
    {
        "id": "04134",
        "college": "UNIVERSITY OF THE PHILIPPINES-OPEN UNIVERSITY"
    },
    {
        "id": "04135",
        "college": "STI EDUCATION SERVICES GROUP-LUCENA"
    },
    {
        "id": "04136",
        "college": "UNIVERSITY OF PERPETUAL HELP SYSTEM DALTA-MOLINO CAMPUS"
    },
    {
        "id": "04137",
        "college": "STI EDUCATION SERVICES GROUP-SAN PABLO"
    },
    {
        "id": "04138",
        "college": "STI EDUCATION SERVICES GROUP-CALAMBA CAMPUS"
    },
    {
        "id": "04139",
        "college": "DOMINICAN COLLEGE OF STA. ROSA"
    },
    {
        "id": "04140",
        "college": "EDUCATIONAL SYSTEMS TECHNOLOGICAL INSTITUTE"
    },
    {
        "id": "04141",
        "college": "KOLEHIYO NG LUNGSOD NG LIPA"
    },
    {
        "id": "04142",
        "college": "OCCIDENTAL MINDORO STATE COLLEGE-LABANGAN CAMPUS"
    },
    {
        "id": "04143",
        "college": "SAINTS JOHN AND PAUL EDUCATIONAL FOUNDATION"
    },
    {
        "id": "04144",
        "college": "STA. TERESA COLLEGE"
    },
    {
        "id": "04146",
        "college": "STI COLLEGE-BACOOR"
    },
    {
        "id": "04147",
        "college": "STI COLLEGE-BATANGAS"
    },
    {
        "id": "04148",
        "college": "STI EDUCATION SERVICES GROUP-STA. CRUZ"
    },
    {
        "id": "04149",
        "college": "STI COLLEGE-LIPA"
    },
    {
        "id": "04150",
        "college": "TRACE COLLEGE"
    },
    {
        "id": "04151",
        "college": "BATANGAS STATE UNIVERSITY-MALVAR"
    },
    {
        "id": "04152",
        "college": "ROMBLON STATE UNIVERSITY-SAN FERNANDO CAMPUS"
    },
    {
        "id": "04153",
        "college": "STI EDUCATION SERVICES GROUP-SOUTHWOODS"
    },
    {
        "id": "04154",
        "college": "AMA COMPUTER COLLEGE-BI\u00d1AN"
    },
    {
        "id": "04155",
        "college": "COLEGIO DE SAN PEDRO"
    },
    {
        "id": "04156",
        "college": "LA CONSOLACION COLLEGE-BI\u00d1AN"
    },
    {
        "id": "04157",
        "college": "LAGUNA SCIENCE AND TECHNOLOGY COLLEGE"
    },
    {
        "id": "04158",
        "college": "CLCC INSTITUTE OF COMPUTER, ARTS & TECHNOLOGY"
    },
    {
        "id": "04159",
        "college": "MT. ST. ALOYSIUS SEMINARY"
    },
    {
        "id": "04160",
        "college": "CAINTA CATHOLIC COLLEGE"
    },
    {
        "id": "04161",
        "college": "STI EDUCATION SERVICES GROUP-CAINTA"
    },
    {
        "id": "04162",
        "college": "MARYHILL COLLEGE"
    },
    {
        "id": "04163",
        "college": "MINDORO STATE COLLEGE OF AGRICULTURE AND TECHNOLOGY-CALAPAN CITY CAMPUS"
    },
    {
        "id": "04164",
        "college": "POLYTECHNIC UNIVERSITY OF THE PHILIPPINES-STO. TOMAS"
    },
    {
        "id": "04165",
        "college": "POLYTECHNIC UNIVERSITY OF THE PHILIPPINES-MULANAY"
    },
    {
        "id": "04168",
        "college": "FULLBRIGHT COLLEGE"
    },
    {
        "id": "04169",
        "college": "UNIVERSITY OF PERPETUAL HELP SYSTEM-GMA CAMPUS"
    },
    {
        "id": "04170",
        "college": "PHILIPPINE MISSIONARY INSTITUTE"
    },
    {
        "id": "04171",
        "college": "LEMERY COLLEGES"
    },
    {
        "id": "04172",
        "college": "AMA COMPUTER COLLEGE-STA.CRUZ"
    },
    {
        "id": "04174",
        "college": "MARINDUQUE MIDWEST COLLEGE"
    },
    {
        "id": "04176",
        "college": "COLEGIO SAN AGUSTIN-BI\u00d1AN"
    },
    {
        "id": "04177",
        "college": "AMA COMPUTER COLLEGE-EAST RIZAL"
    },
    {
        "id": "04178",
        "college": "MINDORO STATE COLLEGE OF AGRICULTURE AND TECHNOLOGY-BONGABONG CAMPUS"
    },
    {
        "id": "04179",
        "college": "OCCIDENTAL MINDORO STATE COLLEGE-MURTHA CAMPUS"
    },
    {
        "id": "04179a",
        "college": "OCCIDENTAL MINDORO STATE COLLEGE-MAMBURAO"
    },
    {
        "id": "04179b",
        "college": "OCCIDENTAL MINDORO STATE COLLEGE-SABLAYAN CAMPUS"
    },
    {
        "id": "04180",
        "college": "OBLATES OF SAINT JOSEPH COLLEGE OF PHILOSOPHY"
    },
    {
        "id": "04181",
        "college": "INTER-GLOBAL COLLEGE FOUNDATION, INC."
    },
    {
        "id": "04182",
        "college": "UNIVERSITY OF PERPETUAL HELP SYSTEM DALTA-CALAMBA"
    },
    {
        "id": "04184",
        "college": "LA SALLE COLLEGE ANTIPOLO FOUNDATION"
    },
    {
        "id": "04185",
        "college": "DALUBHASAAN NG LUNGSOD NG SAN PABLO"
    },
    {
        "id": "04186",
        "college": "ST. ALPHONSUS SCHOOL OF THEOLOGY"
    },
    {
        "id": "04188",
        "college": "IETI COLLEGE OF SCIENCE AND TECHNOLOGY"
    },
    {
        "id": "04189",
        "college": "PHILIPPINE NATIONAL POLICE ACADEMY"
    },
    {
        "id": "04190",
        "college": "ADVENTIST INTERNATIONAL INSTITUTE OF ADVANCED STUDIES"
    },
    {
        "id": "04192",
        "college": "BINANGONAN CATHOLIC COLLEGE"
    },
    {
        "id": "04193",
        "college": "PRINCE OF PEACE COLLEGE"
    },
    {
        "id": "04195",
        "college": "AMA COMPUTER COLLEGE-DASMARI\u00d1AS"
    },
    {
        "id": "04196",
        "college": "AMA COMPUTER COLLEGE-BATANGAS CITY"
    },
    {
        "id": "04197",
        "college": "MONTESSORI PROFESSIONAL COLLEGE"
    },
    {
        "id": "04198",
        "college": "SOUTHERN LUZON STATE UNIVERSITY-TAGKAWAYAN"
    },
    {
        "id": "04199",
        "college": "EMILIO AGUINALDO EDUCATIONAL CORPORATION-EMILIO AGUINALDO COLLEGE"
    },
    {
        "id": "04200",
        "college": "ALITAGTAG COLLEGE"
    },
    {
        "id": "04201",
        "college": "AMA COMPUTER COLLEGE-LIPA CITY"
    },
    {
        "id": "04202",
        "college": "JOHN PAUL COLLEGE"
    },
    {
        "id": "04203",
        "college": "MARINDUQUE STATE COLLEGE-GASAN CAMPUS"
    },
    {
        "id": "04204",
        "college": "MARINDUQUE STATE COLLEGE-STA. CRUZ CAMPUS"
    },
    {
        "id": "04205",
        "college": "NATIONAL COLLEGE OF SCIENCE AND TECHNOLOGY"
    },
    {
        "id": "04206",
        "college": "PALAWAN STATE UNIVERSITY-ARACELI"
    },
    {
        "id": "04207",
        "college": "PALAWAN STATE UNIVERSITY- BROOKE'S POINT"
    },
    {
        "id": "04208",
        "college": "PALAWAN STATE UNIVERSITY-CORON"
    },
    {
        "id": "04209",
        "college": "PALAWAN STATE UNIVERSITY-CUYO"
    },
    {
        "id": "04210",
        "college": "PALAWAN STATE UNIVERSITY-QUEZON"
    },
    {
        "id": "04211",
        "college": "PALAWAN STATE UNIVERSITY-ROXAS"
    },
    {
        "id": "04212",
        "college": "PALAWAN STATE UNIVERSITY-TAYTAY"
    },
    {
        "id": "04213",
        "college": "ROMBLON STATE UNIVERSITY-CALATRAVA CAMPUS"
    },
    {
        "id": "04215",
        "college": "ROMBLON STATE UNIVERSITY-SAN AGUSTIN CAMPUS"
    },
    {
        "id": "04216",
        "college": "ROMBLON STATE UNIVERSITY-CAJIDIOCAN CAMPUS"
    },
    {
        "id": "04217",
        "college": "ROMBLON STATE UNIVERSITY-STA. FE CAMPUS"
    },
    {
        "id": "04218",
        "college": "ROMBLON STATE UNIVERSITY-STA. MARIA CAMPUS"
    },
    {
        "id": "04219a",
        "college": "ROMBLON STATE UNIVERSITY-ROMBLON CAMPUS"
    },
    {
        "id": "04220",
        "college": "UNIVERSITY OF RIZAL SYSTEM-ANGONO"
    },
    {
        "id": "04221",
        "college": "UNIVERSITY OF RIZAL SYSTEM-PILILIA"
    },
    {
        "id": "04222",
        "college": "UNIVERSITY OF RIZAL SYSTEM-RODRIGUEZ"
    },
    {
        "id": "04223",
        "college": "ROGATIONIST COLLEGE"
    },
    {
        "id": "04224",
        "college": "SOUTHERN LUZON STATE UNIVERSITY-INFANTA"
    },
    {
        "id": "04225",
        "college": "SAINT JOHN COLLEGES"
    },
    {
        "id": "04227",
        "college": "WESTERN PHILIPPINES UNIVERSITY-PUERTO PRINCESA"
    },
    {
        "id": "04228",
        "college": "SOUTHERN LUZON STATE UNIVERSITY-ALABAT"
    },
    {
        "id": "04229",
        "college": "SOUTHERN LUZON STATE UNIVERSITY-LUCENA"
    },
    {
        "id": "04230",
        "college": "SOUTHERN LUZON STATE UNIVERSITY-POLILIO"
    },
    {
        "id": "04232",
        "college": "AMA COMPUTER COLLEGE-CALAMBA CAMPUS"
    },
    {
        "id": "04233",
        "college": "AMA COMPUTER COLLEGE-LUCENA"
    },
    {
        "id": "04234",
        "college": "CAVITE WEST POINT COLLEGE"
    },
    {
        "id": "04235",
        "college": "OUR LADY OF ASSUMPTION COLLEGE OF LAGUNA"
    },
    {
        "id": "04236",
        "college": "SAN LORENZO RUIZ SEMINARY"
    },
    {
        "id": "04237",
        "college": "SOUTHERN PHILIPPINES INSTITUTE OF SCIENCE AND TECHNOLOGY"
    },
    {
        "id": "04239",
        "college": "ST. MATTHEW COLLEGE"
    },
    {
        "id": "04240",
        "college": "WORLD CITI COLLEGES-ANTIPOLO CITY"
    },
    {
        "id": "04243",
        "college": "PALAWAN STATE UNIVERSITY-NEW IBAJAY, EL NIDO"
    },
    {
        "id": "04244",
        "college": "UNIVERSITY OF RIZAL SYSTEM-BINANGONAN"
    },
    {
        "id": "04245",
        "college": "ABE INTERNATIONAL BUSINESS COLLEGE-CAINTA"
    },
    {
        "id": "04250",
        "college": "FIRST ASIA INSTITUTE OF TECHNOLOGY AND HUMANITIES"
    },
    {
        "id": "04251",
        "college": "HOLY CHILD JESUS COLLEGE"
    },
    {
        "id": "04252",
        "college": "LYCEUM OF THE PHILIPPINES-LAGUNA"
    },
    {
        "id": "04254",
        "college": "ST. JUDE COLLEGE-DASMARI\u00d1AS"
    },
    {
        "id": "04256",
        "college": "WESLEYAN UNIVERSITY-PHILIPPINES-AURORA"
    },
    {
        "id": "04257",
        "college": "SAINT FRANCIS INSTITUTE OF COMPUTER STUDIES"
    },
    {
        "id": "04259",
        "college": "PALAWAN STATE UNIVERSITY-RIZAL"
    },
    {
        "id": "04260",
        "college": "CAVITE STATE UNIVERSITY-CAVITE CITY CAMPUS"
    },
    {
        "id": "04262",
        "college": "LYCEUM OF THE PHILIPPINES UNIVERSITY-ST. CABRINI SCHOOL OF HEALTH SCIENCES"
    },
    {
        "id": "04266",
        "college": "CLARENDON COLLEGE"
    },
    {
        "id": "04267",
        "college": "BAPTIST BIBLE SEMINARY AND INSTITUTE"
    },
    {
        "id": "04269",
        "college": "BAPTIST VOICE BIBLE COLLEGE"
    },
    {
        "id": "04272",
        "college": "CALAMBA DOCTORS' COLLEGE"
    },
    {
        "id": "04273",
        "college": "MINA DE ORO INSTITUTE OF SCIENCE AND TECHNOLOGY"
    },
    {
        "id": "04274",
        "college": "LNC CORINTHIAN CENTER"
    },
    {
        "id": "04278",
        "college": "STI COLLEGE-ROSARIO"
    },
    {
        "id": "04279",
        "college": "UNIDA CHRISTIAN COLLEGES"
    },
    {
        "id": "04280",
        "college": "DALUBHASAAN NG LUNGSOD NG LUCENA"
    },
    {
        "id": "04282",
        "college": "CASA DEL NI\u00d1O COLLEGE"
    },
    {
        "id": "04283",
        "college": "ARK OF THE COVENANT MONTESSORI CHAMBER OF LEARNING COLLEGE"
    },
    {
        "id": "04284",
        "college": "MABINI COLLEGE OF BATANGAS"
    },
    {
        "id": "04285",
        "college": "STI COLLEGE-BALAYAN"
    },
    {
        "id": "04286",
        "college": "STI COLLEGE-STA. ROSA"
    },
    {
        "id": "04287",
        "college": "UNIVERSITY OF RIZAL SYSTEM-CAINTA"
    },
    {
        "id": "04288",
        "college": "UNIVERSITY OF RIZAL SYSTEM-CARDONA"
    },
    {
        "id": "04289",
        "college": "UNIVERSITY OF RIZAL SYSTEM-ANTIPOLO"
    },
    {
        "id": "04291",
        "college": "LA CONSOLACION COLLEGE-TANAUAN"
    },
    {
        "id": "04293",
        "college": "DMMC INSTITUTE OF HEALTH SCIENCES"
    },
    {
        "id": "04294",
        "college": "SAINT FRANCIS OF ASSISI COLLEGE-CAVITE"
    },
    {
        "id": "04295",
        "college": "OLIVAREZ COLLEGE-TAGAYTAY"
    },
    {
        "id": "04296",
        "college": "ST. DOMINIC COLLEGE OF ASIA"
    },
    {
        "id": "04297",
        "college": "POWER SCHOOL OF TECHNOLOGY"
    },
    {
        "id": "04299",
        "college": "PHILIPPINE WOMEN'S UNIVERSITY-CAREER DEVELOPMENT AND CONTINUING EDUCATION CENTER-CALAMBA CITY"
    },
    {
        "id": "04300",
        "college": "CHRISTIAN COLLEGE OF TANAUAN"
    },
    {
        "id": "04302",
        "college": "PALAWAN TECHNOLOGICAL COLLEGE"
    },
    {
        "id": "04305",
        "college": "PAMANTASAN NG CABUYAO"
    },
    {
        "id": "04307",
        "college": "OUR LADY OF THE MOST HOLY ROSARY SEMINARY"
    },
    {
        "id": "04308",
        "college": "BATANGAS EASTERN COLLEGES"
    },
    {
        "id": "04309",
        "college": "BATANGAS STATE UNIVERSITY-LEMERY"
    },
    {
        "id": "04318",
        "college": "CAVITE STATE UNIVERSITY-CARMONA CAMPUS"
    },
    {
        "id": "04319",
        "college": "CAVITE STATE UNIVERSITY-IMUS CAMPUS"
    },
    {
        "id": "04323",
        "college": "EBENEZER INTERNATIONAL COLLEGES"
    },
    {
        "id": "04324",
        "college": "SOUTHDALE INTERNATIONAL SCHOOL OF SCIENCE, ARTS AND TECHNOLOGY"
    },
    {
        "id": "04325",
        "college": "ISHRM SCHOOL SYSTEM"
    },
    {
        "id": "04326",
        "college": "STI COLLEGE-DASMARI\u00d1AS"
    },
    {
        "id": "04329",
        "college": "QUEZON CENTER FOR RESEARCH AND STUDIES-INSTITUTE OF MANAGEMENT"
    },
    {
        "id": "04331",
        "college": "ST. FRANCIS DE SALES THEOLOGICAL SEMINARY"
    },
    {
        "id": "04331b",
        "college": "INNOVATIVE COLLEGE OF SCIENCE AND TECHNOLOGY"
    },
    {
        "id": "04332",
        "college": "INFORMATICS INTERNATIONAL COLLEGE-CAINTA"
    },
    {
        "id": "04332b",
        "college": "ST. ANTHONY COLLEGE-CALAPAN CITY"
    },
    {
        "id": "04333",
        "college": "PNTC COLLEGES"
    },
    {
        "id": "04334",
        "college": "INTERNATIONAL PEACE LEADERSHIP COLLEGE"
    },
    {
        "id": "04336",
        "college": "STI COLLEGE-TANAUAN"
    },
    {
        "id": "04338",
        "college": "PHILIPPINE WOMEN'S UNIVERSITY-CAREER DEVELOPMENT AND CONTINUING EDUCATION CENTER-STA. CRUZ"
    },
    {
        "id": "04339",
        "college": "MANUEL S. ENVERGA INSTITUTE FOUNDATION-SAN ANTONIO"
    },
    {
        "id": "04340",
        "college": "ALL NATIONS COLLEGE"
    },
    {
        "id": "04341",
        "college": "INTERNATIONAL CHRISTIAN COLLEGE OF MANILA"
    },
    {
        "id": "04342",
        "college": "PHILIPPINE INTERNATIONAL COLLEGE"
    },
    {
        "id": "04343",
        "college": "MONTESSORI PROFESSIONAL COLLEGE-IMUS"
    },
    {
        "id": "04344",
        "college": "TEODORO M. LUANSING COLLEGE OF ROSARIO"
    },
    {
        "id": "04345",
        "college": "COLEGIO DE MONTALBAN"
    },
    {
        "id": "04347",
        "college": "ST. CONSTANTINE INSTITUTE OF SCIENCE AND TECHNOLOGY"
    },
    {
        "id": "04348",
        "college": "PAMBAYANG KOLEHIYO NG MAUBAN"
    },
    {
        "id": "04350",
        "college": "CAVITE STATE UNIVERSITY-TRECE MARTIRES CITY CAMPUS"
    },
    {
        "id": "04351",
        "college": "OUR LADY OF ASSUMPTION COLLEGE-CABUYAO"
    },
    {
        "id": "04352",
        "college": "SKILL POWER INSTITUTE"
    },
    {
        "id": "04354",
        "college": "OXFORDIAN COLLEGES"
    },
    {
        "id": "04355",
        "college": "CVE COLLEGES"
    },
    {
        "id": "04356",
        "college": "CITY COLLEGE OF CALAMBA"
    },
    {
        "id": "04357",
        "college": "SAN SEBASTIAN COLLEGE RECOLETOS-CANLUBANG"
    },
    {
        "id": "04358",
        "college": "LAGUNA UNIVERSITY"
    },
    {
        "id": "04359",
        "college": "COLEGIO NG LUNGSOD NG BATANGAS"
    },
    {
        "id": "04360",
        "college": "WESTMEAD INTERNATIONAL SCHOOL"
    },
    {
        "id": "04361",
        "college": "AGONCILLO COLLEGE"
    },
    {
        "id": "04362",
        "college": "CAVITE STATE UNIVERSITY-SILANG CAMPUS"
    },
    {
        "id": "04363",
        "college": "BATANGAS STATE UNIVERSITY-ALANGILAN"
    },
    {
        "id": "04365",
        "college": "COLEGIO DE AMORE"
    },
    {
        "id": "04366",
        "college": "FAR EASTERN POLYTECHNIC COLLEGE"
    },
    {
        "id": "04367",
        "college": "IMMANUEL THEOLOGICAL SEMINARY"
    },
    {
        "id": "04369",
        "college": "BATANGAS COLLEGE OF ARTS AND SCIENCES"
    },
    {
        "id": "04370",
        "college": "UNIVERSITY OF RIZAL SYSTEM-TAYTAY"
    },
    {
        "id": "04371",
        "college": "SOUTHERN LUZON STATE UNIVERSITY-TIAONG CAMPUS"
    },
    {
        "id": "04372",
        "college": "MALAYAN COLLEGES OF LAGUNA"
    },
    {
        "id": "04375",
        "college": "CITY COLLEGE OF TAGAYTAY"
    },
    {
        "id": "04376",
        "college": "NYK-TDG MARITIME ACADEMY"
    },
    {
        "id": "04377",
        "college": "BROOKFIELD COLLEGE"
    },
    {
        "id": "04378",
        "college": "SUMULONG COLLEGE OF ARTS AND SCIENCES"
    },
    {
        "id": "04379",
        "college": "ST. VINCENT COLLEGE OF CABUYAO"
    },
    {
        "id": "04380",
        "college": "OUR LADY OF FATIMA UNIVERSITY-ANTIPOLO"
    },
    {
        "id": "04381",
        "college": "STI COLLEGE-TANAY"
    },
    {
        "id": "04382",
        "college": "LYCEUM OF THE PHILIPPINES-CAVITE CAMPUS"
    },
    {
        "id": "04383",
        "college": "ASIAN INSTITUTE OF TECHNOLOGY AND EDUCATION-TIAONG CAMPUS"
    },
    {
        "id": "04384",
        "college": "CAVITE STATE UNIVERSITY-TANZA CAMPUS"
    },
    {
        "id": "04385",
        "college": "CAVITE STATE UNIVERSITY-BACOOR CITY CAMPUS"
    },
    {
        "id": "04386",
        "college": "CAVITE STATE UNIVERSITY-GENERAL TRIAS CAMPUS"
    },
    {
        "id": "04387",
        "college": "SAN MATEO MUNICIPAL COLLEGE"
    },
    {
        "id": "04388",
        "college": "PHILIPPINE BEST TRAINING SYSTEMS COLLEGES"
    },
    {
        "id": "04389",
        "college": "ST. JOSEPH'S COLLEGE OF RODRIGUEZ"
    },
    {
        "id": "04390",
        "college": "TRECE MARTIRES CITY COLLEGE"
    },
    {
        "id": "04391",
        "college": "SOUTHERN LUZON STATE UNIVERSITY-GUMACA CAMPUS"
    },
    {
        "id": "04392",
        "college": "COLLEGE OF SAN BENILDO-RIZAL"
    },
    {
        "id": "04395",
        "college": "COLEGIO DE PORTA VAGA"
    },
    {
        "id": "04397",
        "college": "STI COLLEGE-TAGAYTAY"
    },
    {
        "id": "04398",
        "college": "COLEGIO DE SANTO CRISTO DE BURGOS"
    },
    {
        "id": "04399",
        "college": "ISHRM SCHOOL-DASMARI\u00d1AS"
    },
    {
        "id": "04400",
        "college": "EAST SYSTEMS COLLEGE OF RIZAL"
    },
    {
        "id": "04401",
        "college": "ALPHA CENTAURI EDUCATIONAL SYSTEM"
    },
    {
        "id": "04402",
        "college": "ASIAN SCHOOL OF HOSPITALITY ARTS"
    },
    {
        "id": "04403",
        "college": "LAGUNA NORTHWESTERN COLLEGE-SLRMC"
    },
    {
        "id": "04404",
        "college": "FAR EASTERN COLLEGE-SILANG"
    },
    {
        "id": "04405",
        "college": "TRIMEX COLLEGES"
    },
    {
        "id": "04407",
        "college": "GRANBY COLLEGES OF SCIENCE & TECHNOLOGY"
    },
    {
        "id": "04408",
        "college": "KURIOS CHRISTIAN COLLEGES FOUNDATION"
    },
    {
        "id": "04410",
        "college": "ABE INTERNATIONAL BUSINESS COLLEGE-QUEZON PROVINCE"
    },
    {
        "id": "04411",
        "college": "ACTS COMPUTER COLLEGE-INFANTA"
    },
    {
        "id": "04412",
        "college": "ASIA-PACIFIC CHRISTIAN COLLEGE AND SEMINARY"
    },
    {
        "id": "04413",
        "college": "ASIA TECHNOLOGICAL SCHOOL OF SCIENCE AND ARTS"
    },
    {
        "id": "04414",
        "college": "CSTC COLLEGE OF SCIENCES TECHNOLOGY AND COMMUNICATIONS"
    },
    {
        "id": "04415",
        "college": "EVANGELICAL THEOLOGICAL COLLEGE OF THE PHILIPPINES-LUZON"
    },
    {
        "id": "04416",
        "college": "GUINAYANGAN COLLEGE FOUNDATION"
    },
    {
        "id": "04417",
        "college": "ICCT COLLEGES FOUNDATION-ANTIPOLO"
    },
    {
        "id": "04418",
        "college": "ICCT COLLEGES FOUNDATION-SAN MATEO"
    },
    {
        "id": "04420",
        "college": "JESUS REIGNS CHRISTIAN COLLEGE FOUNDATION-AMADEO"
    },
    {
        "id": "04421",
        "college": "LAGUNA MARITIME ARTS AND BUSINESS COLLEGES"
    },
    {
        "id": "04422",
        "college": "MARY HELP OF CHRISTIAN COLLEGE, SALESIAN SISTERS"
    },
    {
        "id": "04423",
        "college": "PIMSAT COLLEGES"
    },
    {
        "id": "04424",
        "college": "SOUTH FORBES CITY COLLEGE"
    },
    {
        "id": "04425",
        "college": "THE BEARER OF LIGHT AND WISDOM COLLEGES"
    },
    {
        "id": "04426",
        "college": "UNIVERSITY OF BATANGAS-LIPA"
    },
    {
        "id": "04427",
        "college": "WEST POINT COLLEGE-MAGALLANES"
    },
    {
        "id": "04428",
        "college": "YOUNG JI COLLEGE"
    },
    {
        "id": "04430",
        "college": "SOUTHERN LUZON STATE UNIVERSITY-CATANAUAN"
    },
    {
        "id": "04431",
        "college": "ACLC COLLEGE OF TAYTAY"
    },
    {
        "id": "04432",
        "college": "COLLEGE OF ARTS AND SCIENCES OF ASIA AND THE PACIFIC"
    },
    {
        "id": "04433",
        "college": "NEW SINAI SCHOOL AND COLLEGES-STA. ROSA"
    },
    {
        "id": "04435",
        "college": "ST. MARY MAGDALENE COLLEGES OF LAGUNA"
    },
    {
        "id": "04436",
        "college": "BWEST COLLEGE"
    },
    {
        "id": "04437",
        "college": "CENTER FOR BIBLICAL STUDIES INSTITUTE & SEMINARY"
    },
    {
        "id": "04438",
        "college": "D'ILLUMINA COLLEGE"
    },
    {
        "id": "04439",
        "college": "ELIJAH INTERNATIONAL WORLD MISSION INSTITUTE"
    },
    {
        "id": "04440",
        "college": "ICT-ED INSTITUTE OF SCIENCE AND TECHNOLOGY"
    },
    {
        "id": "04441",
        "college": "ICCT COLLEGES FOUNDATION-BINANGONAN"
    },
    {
        "id": "04442",
        "college": "ICCT COLLEGES FOUNDATION-TAYTAY"
    },
    {
        "id": "04443",
        "college": "MATER REDEMPTORIS COLLEGIUM"
    },
    {
        "id": "04444",
        "college": "MIND AND INTEGRITY COLLEGE"
    },
    {
        "id": "04446",
        "college": "COLLEGE OF SAINT JOHN PAUL (II) ARTS AND SCIENCES"
    },
    {
        "id": "04447",
        "college": "ST. AUGUSTINE SCHOOL OF NURSING-LIPA"
    },
    {
        "id": "04448",
        "college": "PAUL COLLEGE OF LEADERSHIP"
    },
    {
        "id": "04449",
        "college": "IKON COLLEGE-CALAMBA"
    },
    {
        "id": "04450",
        "college": "ACLC COLLEGE OF SAN PABLO"
    },
    {
        "id": "04453",
        "college": "CITI GLOBAL COLLEGE-BI\u00d1AN"
    },
    {
        "id": "04454",
        "college": "FAR EAST ASIA PACIFIC INSTITUTE OF TOURISM SCIENCE"
    },
    {
        "id": "04455",
        "college": "GUARDIAN BONA FIDE FOR HOPE FOUNDATION"
    },
    {
        "id": "04458",
        "college": "ST. AUGUSTINE SCHOOL OF NURSING - LUCENA"
    },
    {
        "id": "04459",
        "college": "NOVA SCHOLA TANAUAN, INC. (NTC EDUCATION-BATANGAS)"
    },
    {
        "id": "04460",
        "college": "INTERNATIONAL EVANGELICAL COLLEGE"
    },
    {
        "id": "04462",
        "college": "DAEHAN COLLEGE OF BUSINESS AND TECHNOLOGY"
    },
    {
        "id": "04463",
        "college": "CITI GLOBAL COLLEGE-CABUYAO"
    },
    {
        "id": "04464",
        "college": "NEW ERA UNIVERSITY - LIPA CAMPUS"
    },
    {
        "id": "04465",
        "college": "NAZARETH INSTITUTE OF ALFONSO"
    },
    {
        "id": "04466",
        "college": "SAINT JOSEPH COLLEGE OF ROSARIO BATANGAS"
    },
    {
        "id": "04467",
        "college": "CARD-MRI DEVELOPMENT INSTITUTE"
    },
    {
        "id": "04468",
        "college": "COLEGIO DE STO. DOMINGO DE SILOS"
    },
    {
        "id": "04469",
        "college": "OUR LADY OF LA SALLETE COLLEGE SEMINARY"
    },
    {
        "id": "04470",
        "college": "ANTIPOLO INSTITUTE OF TECHNOLOGY"
    },
    {
        "id": "04471",
        "college": "MARASIGAN INSTITUTE OF SCIENCE AND TECHNOLOGY"
    },
    {
        "id": "04472",
        "college": "MFI FOUNDATION-JALA-JALA"
    },
    {
        "id": "04473",
        "college": "RENAISSANCE SCHOOL OF SCIENCE AND TECHNOLOGY"
    },
    {
        "id": "04475",
        "college": "TANAUAN CITY COLLEGE"
    },
    {
        "id": "04477",
        "college": "ROYAL BRITISH COLLEGE, INC."
    },
    {
        "id": "04483",
        "college": "AISAT COLLEGE-DASMARINAS, INC."
    },
    {
        "id": "04487",
        "college": "ONE CAINTA COLLEGE"
    },
    {
        "id": "04490",
        "college": "NEW ERA UNIVERSITY-BARAS"
    },
    {
        "id": "05001",
        "college": "AEMILIANUM COLLEGE INC."
    },
    {
        "id": "05003",
        "college": "AGO MEDICAL AND EDUCATIONAL CENTER"
    },
    {
        "id": "05003a",
        "college": "BICOL CHRISTIAN COLLEGE OF MEDICINE"
    },
    {
        "id": "05005",
        "college": "DE VERA INSTITUTE OF TECHNOLOGY"
    },
    {
        "id": "05007",
        "college": "ANNUNCIATION COLLEGE OF BACON SORSOGON UNIT"
    },
    {
        "id": "05008",
        "college": "UNIVERSITY OF SANTO TOMAS-LEGAZPI"
    },
    {
        "id": "05009",
        "college": "ATENEO DE NAGA UNIVERSITY"
    },
    {
        "id": "05011",
        "college": "BICOL COLLEGE"
    },
    {
        "id": "05012",
        "college": "BICOL STATE COLLEGE OF APPLIED SCIENCES AND TECHNOLOGY"
    },
    {
        "id": "05013",
        "college": "CENTRAL BICOL STATE UNIVERSITY OF AGRICULTURE-SIPOCOT"
    },
    {
        "id": "05014",
        "college": "BICOL MERCHANT MARINE COLLEGE"
    },
    {
        "id": "05015",
        "college": "BICOL UNIVERSITY-MAIN"
    },
    {
        "id": "05016",
        "college": "BICOL UNIVERSITY-DARAGA CAMPUS"
    },
    {
        "id": "05017",
        "college": "BICOL UNIVERSITY-COLLEGE OF AGRICULTURE AND FORESTRY"
    },
    {
        "id": "05018",
        "college": "BICOL UNIVERSITY-TABACO CAMPUS"
    },
    {
        "id": "05020",
        "college": "CAMARINES NORTE COLLEGE"
    },
    {
        "id": "05021",
        "college": "CAMARINES NORTE STATE COLLEGE-MAIN"
    },
    {
        "id": "05022",
        "college": "CITY COLLEGE OF NAGA"
    },
    {
        "id": "05023",
        "college": "CAMARINES SUR POLYTECHNIC COLLEGE"
    },
    {
        "id": "05024",
        "college": "CENTRAL BICOL STATE UNIVERSITY OF AGRICULTURE-MAIN"
    },
    {
        "id": "05025",
        "college": "CARAMOAN COMMUNITY COLLEGE"
    },
    {
        "id": "05026",
        "college": "CATAINGAN MUNICIPAL COLLEGE"
    },
    {
        "id": "05027",
        "college": "CATANDUANES STATE UNIVERSITY-PANGANIBAN"
    },
    {
        "id": "05028",
        "college": "CATANDUANES COLLEGES"
    },
    {
        "id": "05029",
        "college": "CATANDUANES STATE UNIVERSITY-MAIN"
    },
    {
        "id": "05030",
        "college": "CEGUERA TECHNOLOGICAL COLLEGES"
    },
    {
        "id": "05032",
        "college": "ST. LOUISE DE MARILLAC COLLEGE OF SORSOGON"
    },
    {
        "id": "05033",
        "college": "UNIVERSIDAD DE STA. ISABEL"
    },
    {
        "id": "05034",
        "college": "COMPUTER ARTS AND TECHNOLOGICAL COLLEGE"
    },
    {
        "id": "05035",
        "college": "COMPUTER COMMUNICATION DEVELOPMENT INSTITUTE-NAGA"
    },
    {
        "id": "05039",
        "college": "DANIEL B. PE\u00d1A MEMORIAL COLLEGE FOUNDATION"
    },
    {
        "id": "05040",
        "college": "DIVINE WORD COLLEGE OF LEGAZPI, INC."
    },
    {
        "id": "05041",
        "college": "DR. EMILIO B. ESPINOSA, SR. MEMORIAL STATE COLLEGE OF AGRICULTURE AND TECHNOLOGY"
    },
    {
        "id": "05044",
        "college": "FELIX O. ALFELOR SR. FOUNDATION COLLEGE"
    },
    {
        "id": "05045",
        "college": "ALFELOR SR. MEMORIAL COLLEGE"
    },
    {
        "id": "05046",
        "college": "FATIMA SCHOOL OF SCIENCE AND TECHNOLOGY"
    },
    {
        "id": "05048",
        "college": "HOLY ROSARY MAJOR SEMINARY"
    },
    {
        "id": "05049",
        "college": "HOLY TRINITY COLLEGE OF CAMARINES SUR"
    },
    {
        "id": "05050",
        "college": "IMMACULATE CONCEPTION COLLEGE-ALBAY"
    },
    {
        "id": "05053",
        "college": "LA CONSOLACION COLLEGE-IRIGA CITY"
    },
    {
        "id": "05054",
        "college": "LA CONSOLACION COLLEGE-DAET"
    },
    {
        "id": "05056",
        "college": "LICEO DE MASBATE"
    },
    {
        "id": "05057",
        "college": "LICEO DE SAN JACINTO FOUNDATION"
    },
    {
        "id": "05058",
        "college": "LIGAO COMMUNITY COLLEGE"
    },
    {
        "id": "05059",
        "college": "MABINI COLLEGES"
    },
    {
        "id": "05060",
        "college": "MARINERS' POLYTECHNIC COLLEGES FOUNDATION OF CANAMAN"
    },
    {
        "id": "05061",
        "college": "MARINERS' POLYTECHNIC COLLEGES, INC."
    },
    {
        "id": "05062",
        "college": "MARINERS' POLYTECHNIC COLLEGES FOUNDATION OF LEGAZPI CITY"
    },
    {
        "id": "05063",
        "college": "MASBATE COLLEGES"
    },
    {
        "id": "05064",
        "college": "MATER SALUTIS COLLEGE SEMINARY"
    },
    {
        "id": "05065",
        "college": "NAGA COLLEGE FOUNDATION"
    },
    {
        "id": "05066",
        "college": "OSME\u00d1A COLLEGES"
    },
    {
        "id": "05067",
        "college": "OUR LADY OF LOURDES COLLEGE FOUNDATION"
    },
    {
        "id": "05068",
        "college": "OUR LADY OF PE\u00d1AFRANCIA SUMMARY"
    },
    {
        "id": "05069",
        "college": "OVILLA TECHNICAL COLLEGE"
    },
    {
        "id": "05070",
        "college": "PARTIDO COLLEGE"
    },
    {
        "id": "05071",
        "college": "PARTIDO STATE UNIVERSITY-MAIN"
    },
    {
        "id": "05072",
        "college": "PERPETUAL HELP PARAMEDICAL SCHOOL, INC."
    },
    {
        "id": "05074",
        "college": "PILI CAPITAL COLLEGE"
    },
    {
        "id": "05075",
        "college": "POLANGUI COMMUNITY COLLEGE"
    },
    {
        "id": "05076",
        "college": "POLYTECHNIC INSTITUTE OF TABACO"
    },
    {
        "id": "05077",
        "college": "NAGA VIEW ADVENTIST COLLEGE"
    },
    {
        "id": "05078",
        "college": "R.G. DE CASTRO COLLEGES"
    },
    {
        "id": "05079",
        "college": "REPUBLIC COLLEGES OF GUINOBATAN"
    },
    {
        "id": "05081",
        "college": "SAN JOSE COMMUNITY COLLEGE"
    },
    {
        "id": "05082",
        "college": "BICOL UNIVERSITY-POLANGUI CAMPUS"
    },
    {
        "id": "05083",
        "college": "SORSOGON COMMUNITY COLLEGE"
    },
    {
        "id": "05084",
        "college": "SORSOGON STATE COLLEGE-MAIN"
    },
    {
        "id": "05085",
        "college": "SOUTHERN BICOL COLLEGES"
    },
    {
        "id": "05086",
        "college": "SOUTHERN LUZON INSTITUTE"
    },
    {
        "id": "05088",
        "college": "SOUTHERN MASBATE ROOSEVELT COLLEGE"
    },
    {
        "id": "05089",
        "college": "TABACO COLLEGE"
    },
    {
        "id": "05090",
        "college": "TANCHULING COLLEGE"
    },
    {
        "id": "05091",
        "college": "UNIVERSITY OF NORTHEASTERN PHILIPPINES"
    },
    {
        "id": "05092",
        "college": "UNIVERSITY OF NUEVA CACERES"
    },
    {
        "id": "05093",
        "college": "UNIVERSITY OF SAINT ANTHONY"
    },
    {
        "id": "05096",
        "college": "VERITAS COLLEGE OF IROSIN"
    },
    {
        "id": "05097",
        "college": "WORLDTECH RESOURCES FOUNDATION-NAGA CITY"
    },
    {
        "id": "05098",
        "college": "WORLDTECH RESOURCES FOUNDATION-IRIGA CITY"
    },
    {
        "id": "05099",
        "college": "CAMARINES NORTE STATE COLLEGE-LABO CAMPUS"
    },
    {
        "id": "05100",
        "college": "CAMARINES NORTE STATE COLLEGE-MERCEDES CAMPUS"
    },
    {
        "id": "05101",
        "college": "CAMARINES NORTE STATE COLLEGE-PANGANIBAN CAMPUS"
    },
    {
        "id": "05103",
        "college": "CENTRAL BICOL STATE UNIVERSITY OF AGRICULTURE-CALABANGA"
    },
    {
        "id": "05107",
        "college": "STI COLLEGE-LEGAZPI"
    },
    {
        "id": "05109",
        "college": "PARTIDO STATE UNIVERSITY-SAG\u00d1AY CAMPUS"
    },
    {
        "id": "05110",
        "college": "HOLY FAMILY CENTER OF STUDIES FOUNDATION"
    },
    {
        "id": "05111",
        "college": "HOLY ROSARY MINOR SEMINARY"
    },
    {
        "id": "05113",
        "college": "LOWER ISAROG FOUNDATION EXPONENT, INC."
    },
    {
        "id": "05118",
        "college": "PARTIDO STATE UNIVERSITY-SAN JOSE CAMPUS"
    },
    {
        "id": "05119",
        "college": "SORSOGON STATE COLLEGE-BULAN CAMPUS"
    },
    {
        "id": "05120",
        "college": "SORSOGON STATE COLLEGE-MAGALLANES CAMPUS"
    },
    {
        "id": "05121",
        "college": "SORSOGON STATE COLLEGE-CASTILLA CAMPUS"
    },
    {
        "id": "05122",
        "college": "SPEED COMPUTER COLLEGE, INC."
    },
    {
        "id": "05124",
        "college": "PARTIDO STATE UNIVERSITY-TINAMBAC CAMPUS"
    },
    {
        "id": "05126",
        "college": "TIWI COMMUNITY COLLEGE"
    },
    {
        "id": "05127",
        "college": "ZAMORA MEMORIAL COLLEGE"
    },
    {
        "id": "05128",
        "college": "COLEGIO DE STA. MONICA OF POLANGUI"
    },
    {
        "id": "05129",
        "college": "COMPUTER COMMUNICATION DEVELOPMENT INSTITUTE-LEGAZPI CITY"
    },
    {
        "id": "05131",
        "college": "RAPU-RAPU COMMUNITY COLLEGE"
    },
    {
        "id": "05132",
        "college": "SORSOGON COLLEGE OF CRIMINOLOGY"
    },
    {
        "id": "05133",
        "college": "ST. PETER BAPTIST COLLEGE FOUNDATION"
    },
    {
        "id": "05135",
        "college": "AMA COMPUTER COLLEGE-LEGAZPI CITY"
    },
    {
        "id": "05136",
        "college": "DR. CARLOS S. LANTING COLLEGE-DR. RUBY LANTING CASAUL EDUCATIONAL FOUNDATION"
    },
    {
        "id": "05137",
        "college": "PLT COLLEGE OF GUINOBATAN"
    },
    {
        "id": "05138",
        "college": "HOLY TRINITY COLLEGE SEMINARY"
    },
    {
        "id": "05139",
        "college": "AMA COMPUTER COLLEGE-NAGA CITY"
    },
    {
        "id": "05142",
        "college": "CAMARINES NORTE SCHOOL OF LAW, ARTS AND SCIENCES"
    },
    {
        "id": "05143",
        "college": "SOLIS INSTITUTE OF TECHNOLOGY"
    },
    {
        "id": "05144",
        "college": "THE LEWIS COLLEGE"
    },
    {
        "id": "05145",
        "college": "WEST COAST COLLEGE"
    },
    {
        "id": "05147",
        "college": "OAS COMMUNITY COLLEGE"
    },
    {
        "id": "05148",
        "college": "LIBON COMMUNITY COLLEGE"
    },
    {
        "id": "05149",
        "college": "STA. ELENA (CAMARINES NORTE) COLLEGE, INC."
    },
    {
        "id": "05150",
        "college": "BAAO COMMUNITY COLLEGE"
    },
    {
        "id": "05151",
        "college": "BRENTWOOD COLLEGE OF ASIA INTERNATIONAL SCHOOL"
    },
    {
        "id": "05152",
        "college": "PARTIDO STATE UNIVERSITY-SALOGON CAMPUS"
    },
    {
        "id": "05153",
        "college": "PARTIDO STATE UNIVERSITY-CARAMOAN CAMPUS"
    },
    {
        "id": "05154",
        "college": "PARTIDO STATE UNIVERSITY-LAGONOY CAMPUS"
    },
    {
        "id": "05155",
        "college": "CALABANGA COMMUNITY COLLEGE"
    },
    {
        "id": "05156",
        "college": "CAPALONGA COLLEGE"
    },
    {
        "id": "05157",
        "college": "SOUTHERN LUZON TECHNOLOGICAL COLLEGE FOUNDATION-LEGAZPI"
    },
    {
        "id": "05158",
        "college": "OUR LADY OF SALVATION COLLEGE"
    },
    {
        "id": "05159",
        "college": "DARAGA COMMUNITY COLLEGE"
    },
    {
        "id": "05161",
        "college": "AERONAUTICAL ACADEMY OF THE PHILIPPINES"
    },
    {
        "id": "05162",
        "college": "COMPUTER COMMUNICATION DEVELOPMENT INSTITUTE-SORSOGON"
    },
    {
        "id": "05163",
        "college": "AMANDO COPE COLLEGE"
    },
    {
        "id": "05164",
        "college": "LUIS H. DILANCO SR. FOUNDATION COLLEGE"
    },
    {
        "id": "05166",
        "college": "REGINA MONDI COLLEGE"
    },
    {
        "id": "05168",
        "college": "SIENA COLLEGE-TIGAON"
    },
    {
        "id": "05169",
        "college": "BALUD MUNICIPAL COLLEGE"
    },
    {
        "id": "05170",
        "college": "CAMARINES NORTE STATE COLLEGE-ENTIENZA CAMPUS"
    },
    {
        "id": "05171",
        "college": "BELEN B. FRANCISCO FOUNDATION"
    },
    {
        "id": "05174",
        "college": "ESTENIAS SCIENCE FOUNDATION SCHOOL, INC."
    },
    {
        "id": "05175",
        "college": "OUR LADY OF THE MOST HOLY TRINITY COLLEGE SEMINARY, INC."
    },
    {
        "id": "05176",
        "college": "PHILIPPINE COMPUTER FOUNDATION COLLEGE-NAGA CITY"
    },
    {
        "id": "05177",
        "college": "CHRISTIAN POLYTECHNIC INSTITUTE OF CATANDUANES"
    },
    {
        "id": "05177a",
        "college": "COMMUNITY COLLEGE OF MANITO"
    },
    {
        "id": "05178",
        "college": "FORBES COLLEGE"
    },
    {
        "id": "05179",
        "college": "BICOL UNIVERSITY GUBAT CAMPUS"
    },
    {
        "id": "05180",
        "college": "SHEPHERDVILLE COLLEGE"
    },
    {
        "id": "05181",
        "college": "ACLC COLLEGE OF DAET"
    },
    {
        "id": "05182",
        "college": "ACLC COLLEGE OF SORSOGON"
    },
    {
        "id": "05183",
        "college": "STI COLLEGE NAGA"
    },
    {
        "id": "05184",
        "college": "INFOTECH DEVELOPMENT SYSTEMS COLLEGES"
    },
    {
        "id": "05185",
        "college": "SOUTHERN LUZON TECHNOLOGICAL COLLEGE FOUNDATION-PILAR"
    },
    {
        "id": "05186",
        "college": "SOUTHERN LUZON TECHNOLOGICAL COLLEGE FOUNDATION-PIODURAN"
    },
    {
        "id": "05187",
        "college": "PHILIPPINE COMPUTER FOUNDATION COLLEGE-PILI"
    },
    {
        "id": "05189",
        "college": "CENTRAL BICOL STATE UNIVERSITY OF AGRICULTURE-PASACAO"
    },
    {
        "id": "05190",
        "college": "BELEN B. FRANCISCO FOUNDATION-ALBAY"
    },
    {
        "id": "05191",
        "college": "CAMARINES NORTE COLLEGE OF ARTS AND BUSINESS"
    },
    {
        "id": "05192",
        "college": "ACLC COLLEGE OF IRIGA CITY"
    },
    {
        "id": "05193",
        "college": "COMPUTER ARTS AND TECHNOLOGICAL COLLEGE-POLANGUI CAMPUS"
    },
    {
        "id": "05194",
        "college": "COMPUTER ARTS AND TECHNOLOGICAL COLLEGE-LIGAO CITY"
    },
    {
        "id": "05195",
        "college": "MOUNTVIEW COLLEGE"
    },
    {
        "id": "05196",
        "college": "AROROY MUNICIPAL COLLEGE"
    },
    {
        "id": "05197",
        "college": "COMPUTER SYSTEMS INSTITUTE"
    },
    {
        "id": "05198",
        "college": "SPJ INTERNATIONAL TECHNOLOGY INSTITUTE INC."
    },
    {
        "id": "05199",
        "college": "CATAINGAN POLYTECHNIC INSTITUTE, INC."
    },
    {
        "id": "05200",
        "college": "MASBATE POLYTECHNIC AND DEVELOPMENT COLLEGE, INC."
    },
    {
        "id": "05201",
        "college": "DONSOL COMMUNITY COLLEGE"
    },
    {
        "id": "05202",
        "college": "SAN PASCUAL POLYTECHNIC COLLEGE"
    },
    {
        "id": "05203",
        "college": "MASBATE CENTRAL TECHNICAL INSTITUTE"
    },
    {
        "id": "05204",
        "college": "CAMARINES NORTE STATE COLLEGE-ABANO CAMPUS"
    },
    {
        "id": "05207",
        "college": "GOVERNOR MARIANO E. VILLAFUERTE COMMUNITY COLLEGE-GARCHITORENA"
    },
    {
        "id": "05208",
        "college": "GOVERNOR MARIANO E. VILLAFUERTE COMMUNITY COLLEGE-LIBMANAN"
    },
    {
        "id": "05209",
        "college": "GOVERNOR MARIANO E. VILLAFUERTE COMMUNITY COLLEGE-SIRUMA"
    },
    {
        "id": "06002",
        "college": "AKLAN CATHOLIC COLLEGE"
    },
    {
        "id": "06003",
        "college": "AKLAN STATE UNIVERSITY-NEW WASHINGTON"
    },
    {
        "id": "06004",
        "college": "AKLAN POLYTECHNIC COLLEGE"
    },
    {
        "id": "06005",
        "college": "AKLAN STATE UNIVERSITY-BANGA CAMPUS"
    },
    {
        "id": "06006",
        "college": "UNIVERSITY OF ANTIQUE - HAMTIC"
    },
    {
        "id": "06009",
        "college": "ACSI COLLEGE ILOILO"
    },
    {
        "id": "06010",
        "college": "BAGO CITY COLLEGE"
    },
    {
        "id": "06011",
        "college": "NORTHERN ILOILO POLYTECHNIC STATE COLLEGE-BATAD CAMPUS"
    },
    {
        "id": "06012",
        "college": "BINALBAGAN CATHOLIC COLLEGE"
    },
    {
        "id": "06013",
        "college": "CABALUM WESTERN COLLEGE"
    },
    {
        "id": "06014",
        "college": "CABARRUS CATHOLIC COLLEGE"
    },
    {
        "id": "06015",
        "college": "WEST VISAYAS STATE UNIVERSITY-CALINOG CAMPUS"
    },
    {
        "id": "06017",
        "college": "CAPIZ STATE UNIVERSITY-MAIN"
    },
    {
        "id": "06018",
        "college": "CARLOS HILADO MEMORIAL STATE COLLEGE-BACOLOD CAMPUS"
    },
    {
        "id": "06019",
        "college": "CARLOS HILADO MEMORIAL STATE COLLEGE-MAIN"
    },
    {
        "id": "06021",
        "college": "CENTRAL PHILIPPINE ADVENTIST COLLEGE"
    },
    {
        "id": "06022",
        "college": "CENTRAL PHILIPPINE UNIVERSITY"
    },
    {
        "id": "06023",
        "college": "COLEGIO DE LA PURISIMA CONCEPCION"
    },
    {
        "id": "06024",
        "college": "COLEGIO SAN AGUSTIN-BACOLOD"
    },
    {
        "id": "06025",
        "college": "COLEGIO DE SAN JOSE-JARO"
    },
    {
        "id": "06026",
        "college": "COLEGIO DE SANTA RITA DE SAN CARLOS"
    },
    {
        "id": "06027",
        "college": "COLEGIO DEL SAGRADO CORAZON DE JESUS"
    },
    {
        "id": "06029",
        "college": "NORTHERN ILOILO POLYTECHNIC STATE COLLEGE-CONCEPCION CAMPUS"
    },
    {
        "id": "06030",
        "college": "VICENTE A. JAVIER MEMORIAL COMMUNITY COLLEGE"
    },
    {
        "id": "06032",
        "college": "ILOILO STATE COLLEGE OF FISHERIES-DINGLE CAMPUS"
    },
    {
        "id": "06034",
        "college": "ILOILO STATE COLLEGE OF FISHERIES-DUMANGAS CAMPUS"
    },
    {
        "id": "06035",
        "college": "FELLOWSHIP BAPTIST COLLEGE"
    },
    {
        "id": "06036",
        "college": "FILAMER CHRISTIAN UNIVERSITY"
    },
    {
        "id": "06038",
        "college": "GARCIA COLLEGE OF TECHNOLOGY"
    },
    {
        "id": "06040",
        "college": "GUIMARAS STATE COLLEGE-MAIN"
    },
    {
        "id": "06040a",
        "college": "GUIMARAS STATE COLLEGE-MOSQUEDA"
    },
    {
        "id": "06042",
        "college": "ILOILO DOCTORS' COLLEGE"
    },
    {
        "id": "06043",
        "college": "ILOILO DOCTORS' COLLEGE OF MEDICINE"
    },
    {
        "id": "06044",
        "college": "ILOILO STATE COLLEGE OF FISHERIES-MAIN"
    },
    {
        "id": "06045",
        "college": "NORTHERN NEGROS STATE COLLEGE OF SCIENCE AND TECHNOLOGY"
    },
    {
        "id": "06045a",
        "college": "NORTHERN NEGROS STATE COLLEGE OF SCIENCE AND TECHNOLOGY-CADIZ"
    },
    {
        "id": "06045b",
        "college": "NORTHERN NEGROS STATE COLLEGE OF SCIENCE AND TECHNOLOGY-ESCALANTE"
    },
    {
        "id": "06045d",
        "college": "NORTHERN NEGROS STATE COLLEGE OF SCIENCE AND TECHNOLOGY-CALATRAVA"
    },
    {
        "id": "06046",
        "college": "JOHN B. LACSON COLLEGES FOUNDATION-BACOLOD"
    },
    {
        "id": "06047",
        "college": "JOHN B. LACSON FOUNDATION MARITIME UNIVERSITY-MOLO"
    },
    {
        "id": "06048",
        "college": "JOHN B. LACSON FOUNDATION MARITIME UNIVERSITY-AREVALO"
    },
    {
        "id": "06049",
        "college": "KABANKALAN CATHOLIC COLLEGE"
    },
    {
        "id": "06050",
        "college": "LA CARLOTA CITY COLLEGE"
    },
    {
        "id": "06051",
        "college": "LA CONSOLACION COLLEGE-BACOLOD"
    },
    {
        "id": "06052",
        "college": "LA CONSOLACION COLLEGE-ISABELA"
    },
    {
        "id": "06054",
        "college": "WEST VISAYAS STATE UNIVERSITY-LAMBUNAO CAMPUS"
    },
    {
        "id": "06055",
        "college": "ILOILO SCIENCE AND TECHNOLOGY UNIVERSITY-LEON CAMPUS"
    },
    {
        "id": "06056",
        "college": "MOUNT CARMEL COLLEGE"
    },
    {
        "id": "06057",
        "college": "ST. THERESE-MTC COLLEGES-TIGBAUAN"
    },
    {
        "id": "06058",
        "college": "CENTRAL PHILIPPINE STATE UNIVERSITY-MAIN CAMPUS"
    },
    {
        "id": "06059",
        "college": "CARLOS HILADO MEMORIAL STATE COLLEGE - COLLEGE OF FISHERIES-BINALBAGAN"
    },
    {
        "id": "06060",
        "college": "NEW LUCENA POLYTECHNIC COLLEGE"
    },
    {
        "id": "06061",
        "college": "NORTHERN ILOILO POLYTECHNIC STATE COLLEGE-BAROTAC VIEJO CAMPUS"
    },
    {
        "id": "06062",
        "college": "NORTH NEGROS COLLEGE"
    },
    {
        "id": "06063",
        "college": "NORTHERN ILOILO POLYTECHNIC STATE COLLEGE-ESTANCIA, ILOILO"
    },
    {
        "id": "06064",
        "college": "NORTHWESTERN VISAYAN COLLEGES"
    },
    {
        "id": "06065",
        "college": "PANAY TECHNOLOGICAL COLLEGE"
    },
    {
        "id": "06066",
        "college": "CAPIZ STATE UNIVERSITY-BURIAS CAMPUS"
    },
    {
        "id": "06068",
        "college": "PHILIPPINE NORMAL UNIVERSITY-CADIZ"
    },
    {
        "id": "06069",
        "college": "UNIVERSITY OF ANTIQUE - MAIN"
    },
    {
        "id": "06070",
        "college": "WEST VISAYAS STATE UNIVERSITY-POTOTAN CAMPUS"
    },
    {
        "id": "06071",
        "college": "CAPIZ STATE UNIVERSITY-PONTEVEDRA CAMPUS"
    },
    {
        "id": "06072",
        "college": "RIVERSIDE COLLEGE"
    },
    {
        "id": "06073",
        "college": "AKLAN STATE UNIVERSITY-KALIBO CAMPUS"
    },
    {
        "id": "06074",
        "college": "ST. ANTHONY COLLEGE OF ROXAS CITY"
    },
    {
        "id": "06075",
        "college": "SAINT ANTHONY'S COLLEGE-ANTIQUE"
    },
    {
        "id": "06076",
        "college": "SAINT GABRIEL COLLEGE"
    },
    {
        "id": "06077",
        "college": "ST. PAUL UNIVERSITY OF ILOILO"
    },
    {
        "id": "06079",
        "college": "ST. VINCENT FERRER SEMINARY"
    },
    {
        "id": "06080",
        "college": "ILOILO STATE COLLEGE OF FISHERIES-SAN ENRIQUE CAMPUS"
    },
    {
        "id": "06081",
        "college": "SANCTA MARIA MATER ET REGINA SEMINARIUM"
    },
    {
        "id": "06082",
        "college": "SILAY INSTITUTE"
    },
    {
        "id": "06083",
        "college": "ILOILO SCIENCE AND TECHNOLOGY UNIVERSITY-MIAGAO CAMPUS"
    },
    {
        "id": "06085",
        "college": "SANTO NI\u00d1O SEMINARY"
    },
    {
        "id": "06086",
        "college": "UNIVERSITY OF ANTIQUE - TARIO LIM ANTIQUE SCHOOL OF FISHERIES"
    },
    {
        "id": "06087",
        "college": "TECHNOLOGICAL UNIVERSITY OF THE PHILIPPINES-VISAYAS"
    },
    {
        "id": "06088",
        "college": "UNIVERSITY OF ILOILO"
    },
    {
        "id": "06089",
        "college": "UNIVERSITY OF NEGROS OCCIDENTAL-RECOLETOS"
    },
    {
        "id": "06090",
        "college": "UNIVERSITY OF SAINT LA SALLE"
    },
    {
        "id": "06091",
        "college": "UNIVERSITY OF SAN AGUSTIN"
    },
    {
        "id": "06092",
        "college": "UNIVERSITY OF THE PHILIPPINES-VISAYAS"
    },
    {
        "id": "06093",
        "college": "NORTHERN ILOILO POLYTECHNIC STATE COLLEGE-SARA CAMPUS"
    },
    {
        "id": "06095",
        "college": "VMA GLOBAL COLLEGE"
    },
    {
        "id": "06096",
        "college": "STI WEST NEGROS UNIVERSITY"
    },
    {
        "id": "06097",
        "college": "WEST VISAYAS STATE UNIVERSITY-MAIN"
    },
    {
        "id": "06098",
        "college": "WESTERN INSTITUTE OF TECHNOLOGY"
    },
    {
        "id": "06099",
        "college": "ILOILO SCIENCE AND TECHNOLOGY UNIVERSITY-MAIN"
    },
    {
        "id": "06100",
        "college": "WEST VISAYAS STATE UNIVERSITY-JANIUAY CAMPUS"
    },
    {
        "id": "06101",
        "college": "NORTHERN ILOILO POLYTECHNIC STATE COLLEGE-LEMERY CAMPUS"
    },
    {
        "id": "06103",
        "college": "ILOILO STATE COLLEGE OF FISHERIES-BAROTAC NUEVO CAMPUS"
    },
    {
        "id": "06104",
        "college": "NORTHERN ILOILO POLYTECHNIC STATE COLLEGE-AJUY CAMPUS"
    },
    {
        "id": "06105",
        "college": "CAPIZ STATE UNIVERSITY-SIGMA CAMPUS"
    },
    {
        "id": "06106",
        "college": "AKLAN STATE UNIVERSITY-IBAJAY CAMPUS"
    },
    {
        "id": "06107",
        "college": "AKLAN STATE UNIVERSITY-MAKATO"
    },
    {
        "id": "06108",
        "college": "STI COLLEGE-ILOILO"
    },
    {
        "id": "06109",
        "college": "PANDAN BAY INSTITUTE"
    },
    {
        "id": "06110",
        "college": "BATAN INTEGRATED COLLEGE OF TECHNOLOGY"
    },
    {
        "id": "06111",
        "college": "BACOLOD CITY COLLEGE"
    },
    {
        "id": "06114",
        "college": "TA\u00d1ON COLLEGE"
    },
    {
        "id": "06115",
        "college": "AMA COMPUTER COLLEGE-BACOLOD"
    },
    {
        "id": "06116",
        "college": "AMA COMPUTER COLLEGE-ILOILO"
    },
    {
        "id": "06118",
        "college": "INTERFACE COMPUTER COLLEGE-ILOILO"
    },
    {
        "id": "06119",
        "college": "COLLEGE OF ST. JOHN-ROXAS"
    },
    {
        "id": "06120",
        "college": "MATER DEI COLLEGE-SILAY CITY"
    },
    {
        "id": "06121",
        "college": "ST. ANNE COLLEGE OF ILOILO"
    },
    {
        "id": "06122",
        "college": "ST. THERESE-MTC COLLEGES-LA FIESTA"
    },
    {
        "id": "06124",
        "college": "CARLOS HILADO MEMORIAL STATE COLLEGE-ALIJIS"
    },
    {
        "id": "06125",
        "college": "ILOILO SCIENCE AND TECHNOLOGY UNIVERSITY-DUMANGAS CAMPUS"
    },
    {
        "id": "06126",
        "college": "ILOILO SCIENCE AND TECHNOLOGY UNIVERSITY-BAROTAC NUEVO CAMPUS"
    },
    {
        "id": "06128",
        "college": "ABE INTERNATIONAL BUSINESS COLLEGE-BACOLOD CITY"
    },
    {
        "id": "06129",
        "college": "DOMINICAN COLLEGE OF ILOILO"
    },
    {
        "id": "06130",
        "college": "INTEGRATED MIDWIVES ASSOCIATION OF THE PHILIPPINES FOUNDATION SCHOOL OF MIDWIFERY"
    },
    {
        "id": "06132",
        "college": "CENTRAL PHILIPPINE STATE UNIVERSITY-CAUAYAN CAMPUS"
    },
    {
        "id": "06133",
        "college": "CENTRAL PHILIPPINE STATE UNIVERSITY-SIPALAY CAMPUS"
    },
    {
        "id": "06135",
        "college": "CAPIZ STATE UNIVERSITY-PILAR CAMPUS"
    },
    {
        "id": "06137",
        "college": "CAPIZ STATE UNIVERSITY-TAPAZ CAMPUS"
    },
    {
        "id": "06138",
        "college": "ST. THERESE-MTC COLLEGES-MAGDALO"
    },
    {
        "id": "06140",
        "college": "ABE INTERNATIONAL BUSINESS COLLEGE-ILOILO"
    },
    {
        "id": "06141",
        "college": "CAPIZ STATE UNIVERSITY-DUMARAO CAMPUS"
    },
    {
        "id": "06143",
        "college": "CENTRAL PHILIPPINE STATE UNIVERSITY-ILOG CAMPUS"
    },
    {
        "id": "06144",
        "college": "STI COLLEGE-KALIBO"
    },
    {
        "id": "06145",
        "college": "CONVENTION BAPTIST BIBLE COLLEGE"
    },
    {
        "id": "06147",
        "college": "HERCOR COLLEGE"
    },
    {
        "id": "06148",
        "college": "LIBACAO COLLEGE OF SCIENCE AND TECHNOLOGY"
    },
    {
        "id": "06149",
        "college": "ALTAVAS COLLEGE"
    },
    {
        "id": "06151",
        "college": "BALETE COMMUNITY COLLEGE"
    },
    {
        "id": "06152",
        "college": "PASSI CITY COLLEGE"
    },
    {
        "id": "06153",
        "college": "CAPIZ STATE UNIVERSITY-POBLACION MAMBUSAO"
    },
    {
        "id": "06154",
        "college": "CAPIZ STATE UNIVERSITY-DAYAO"
    },
    {
        "id": "06155",
        "college": "SACRED HEART SEMINARY (BACOLOD) SCHOOL"
    },
    {
        "id": "06156",
        "college": "SAINT JOHN MARY VIANNEY SEMINARY COLLEGE"
    },
    {
        "id": "06159",
        "college": "CENTRAL PHILIPPINE STATE UNIVERSITY-MOISES PADILLA CAMPUS"
    },
    {
        "id": "06161",
        "college": "CENTRAL PHILIPPINE STATE UNIVERSITY-HINOBA-AN CAMPUS"
    },
    {
        "id": "06162",
        "college": "CENTRAL PHILIPPINE STATE UNIVERSITY-CANDONI"
    },
    {
        "id": "06163",
        "college": "ST. VINCENT COLLEGE OF SCIENCE AND TECHNOLOGY"
    },
    {
        "id": "06164",
        "college": "SOUTHLAND COLLEGE"
    },
    {
        "id": "06165",
        "college": "CEDAR COLLEGE"
    },
    {
        "id": "06166",
        "college": "ADVANCE CENTRAL COLLEGE"
    },
    {
        "id": "06167",
        "college": "GSEF COLLEGE"
    },
    {
        "id": "06168",
        "college": "WEST VISAYAS STATE UNIVERSITY-LAMBUNAO CAMPUS"
    },
    {
        "id": "06169",
        "college": "WEST VISAYAS STATE UNIVERSITY-HIMAMAYLAN CAMPUS EXTENSION"
    },
    {
        "id": "06170",
        "college": "CENTRAL PHILIPPINE STATE UNIVERSITY-HINIGARAN CAMPUS"
    },
    {
        "id": "06171",
        "college": "ACLC COLLEGE OF ILOILO"
    },
    {
        "id": "06172",
        "college": "CENTRAL PHILIPPINE STATE UNIVERSITY - VICTORIAS CITY CAMPUS"
    },
    {
        "id": "06173",
        "college": "COLEGIO DE STA. ANA DE VICTORIAS"
    },
    {
        "id": "06174",
        "college": "SANTA ISABEL COLLEGE OF ILOILO CITY"
    },
    {
        "id": "06175",
        "college": "HUA SIONG COLLEGE OF ILOILO"
    },
    {
        "id": "06176",
        "college": "CENTRAL PHILIPPINE STATE UNIVERSITY - SAN CARLOS CAMPUS"
    },
    {
        "id": "06177",
        "college": "GUIMARAS STATE COLLEGE-BATERNA CAMPUS"
    },
    {
        "id": "06178",
        "college": "CATHOLIC MING YUAN COLLEGE"
    },
    {
        "id": "06179",
        "college": "COLLEGE OF ARTS AND SCIENCES OF ASIA AND THE PACIFIC-BACOLOD CITY"
    },
    {
        "id": "06180",
        "college": "PHILIPPINE COLLEGE OF BUSINESS AND ACCOUNTANCY"
    },
    {
        "id": "06181",
        "college": "ST. VINCENT COLLEGE OF BUSINESS AND ACCOUNTANCY"
    },
    {
        "id": "06182",
        "college": "ILOILO CITY COMMUNITY COLLEGE"
    },
    {
        "id": "06183",
        "college": "I-TECH COLLEGE BAGO CITY, INC."
    },
    {
        "id": "07001",
        "college": "AMA COMPUTER COLLEGE- CEBU CITY"
    },
    {
        "id": "07002",
        "college": "ASIAN COLLEGE OF TECHNOLOGY"
    },
    {
        "id": "07003",
        "college": "BIT INTERNATIONAL COLLEGE- SIQUIJOR, INC."
    },
    {
        "id": "07004",
        "college": "BAPTIST THEOLOGICAL COLLEGE, INC."
    },
    {
        "id": "07006",
        "college": "BLESSED TRINITY COLLEGE-A.R. OF TALIBON, BOHOL, INC."
    },
    {
        "id": "07008",
        "college": "BIT INTERNATIONAL COLLEGE- TAGBILARAN, INC."
    },
    {
        "id": "07009",
        "college": "BIT INTERNATIONAL COLLEGE- JAGNA, INC."
    },
    {
        "id": "07010",
        "college": "BIT INTERNATIONAL COLLEGE- TALIBON, INC."
    },
    {
        "id": "07011",
        "college": "BOHOL ISLAND STATE UNIVERSITY- TAGBILARAN"
    },
    {
        "id": "07012",
        "college": "BOHOL ISLAND STATE UNIVERSITY - CANDIJAY"
    },
    {
        "id": "07013",
        "college": "BOHOL ISLAND STATE UNIVERSITY - CALAPE CAMPUS"
    },
    {
        "id": "07014",
        "college": "CEBU AERONAUTICAL TECHNICAL SCHOOL"
    },
    {
        "id": "07015",
        "college": "CEBU DOCTORS' UNIVERSITY"
    },
    {
        "id": "07016",
        "college": "CEBU DOCTORS' UNIVERSITY COLLEGE OF MEDICINE"
    },
    {
        "id": "07017",
        "college": "CEBU EASTERN COLLEGE, INC."
    },
    {
        "id": "07018",
        "college": "CEBU INSTITUTE OF MEDICINE"
    },
    {
        "id": "07019",
        "college": "CEBU INSTITUTE OF TECHNOLOGY- UNIVERSITY, INC."
    },
    {
        "id": "07021",
        "college": "CEBU ROOSEVELT MEMORIAL COLLEGES, INC."
    },
    {
        "id": "07022",
        "college": "SAINT PAUL COLLEGE FOUNDATION, INC."
    },
    {
        "id": "07023",
        "college": "CEBU SCHOOL OF MIDWIFERY"
    },
    {
        "id": "07024",
        "college": "CEBU NORMAL UNIVERSITY"
    },
    {
        "id": "07024a",
        "college": "CEBU NORMAL UNIVERSITY - BALAMBAN"
    },
    {
        "id": "07024b",
        "college": "CEBU NORMAL UNIVERSITY - MEDELLIN"
    },
    {
        "id": "07025",
        "college": "CEBU TECHNOLOGICAL UNIVERSITY-MAIN CAMPUS"
    },
    {
        "id": "07026",
        "college": "COLLEGE OF TECHNOLOGICAL SCIENCES-CEBU, INC."
    },
    {
        "id": "07027",
        "college": "NEGROS ORIENTAL STATE UNIVERSITY-MAIN CAMPUS"
    },
    {
        "id": "07027a",
        "college": "NEGROS ORIENTAL STATE UNIVERSITY-MABINAY CAMPUS"
    },
    {
        "id": "07029",
        "college": "COLEGIO DE SANTA CATALINA DE ALEJANDRIA, INC."
    },
    {
        "id": "07030",
        "college": "CONCORD TECHNICAL INSTITUTE, INC."
    },
    {
        "id": "07031",
        "college": "CEBU TECHNOLOGICAL UNIVERSITY-ARGAO CAMPUS"
    },
    {
        "id": "07032",
        "college": "CEBU TECHNOLOGICAL UNIVERSITY-DAANBANTAYAN CAMPUS"
    },
    {
        "id": "07033",
        "college": "CEBU TECHNOLOGICAL UNIVERSITY-DANAO CITY CAMPUS"
    },
    {
        "id": "07034",
        "college": "CEBU TECHNOLOGICAL UNIVERSITY-BARILI CAMPUS"
    },
    {
        "id": "07035",
        "college": "CEBU TECHNOLOGICAL UNIVERSITY-MOALBOAL CAMPUS"
    },
    {
        "id": "07036",
        "college": "CEBU TECHNOLOGICAL UNIVERSITY-SAN FRANCISCO CAMPUS"
    },
    {
        "id": "07037",
        "college": "CEBU TECHNOLOGICAL UNIVERSITY-TUBURAN CAMPUS"
    },
    {
        "id": "07038",
        "college": "NEGROS ORIENTAL STATE UNIVERSITY-BAIS I"
    },
    {
        "id": "07039",
        "college": "NEGROS ORIENTAL STATE UNIVERSITY-GUIHULNGAN"
    },
    {
        "id": "07040",
        "college": "HOLY NAME UNIVERSITY"
    },
    {
        "id": "07041",
        "college": "DIAZ COLLEGE"
    },
    {
        "id": "07042",
        "college": "FELIPE R. VERALLO MEMORIAL FOUNDATION, INC."
    },
    {
        "id": "07043",
        "college": "FOUNDATION UNIVERSITY, INC."
    },
    {
        "id": "07044",
        "college": "NEGROS ORIENTAL STATE UNIVERSITY -BAIS II"
    },
    {
        "id": "07045",
        "college": "UNIVERSITY OF THE VISAYAS-GULLAS COLLEGE OF MEDICINE"
    },
    {
        "id": "07046",
        "college": "HOLY TRINITY COLLEGE"
    },
    {
        "id": "07047",
        "college": "IMMACULATE HEART OF MARY SEMINARY, INC."
    },
    {
        "id": "07048",
        "college": "INDIANA SCHOOL OF AERONAUTICS"
    },
    {
        "id": "07049",
        "college": "SIQUIJOR STATE COLLEGE"
    },
    {
        "id": "07050",
        "college": "UNIVERSITY OF THE VISAYAS- MANDAUE"
    },
    {
        "id": "07053",
        "college": "MATER DEI COLLEGE, INC."
    },
    {
        "id": "07054",
        "college": "NEGROS ORIENTAL STATE UNIVERSITY-BAYAWAN"
    },
    {
        "id": "07055",
        "college": "NORTHERN CEBU COLLEGES, INC."
    },
    {
        "id": "07056",
        "college": "PMI COLLEGES, INC."
    },
    {
        "id": "07058",
        "college": "PHILIPPINE STATE COLLEGE OF AERONAUTICS-MACTAN AIR BASE"
    },
    {
        "id": "07059",
        "college": "SAINT FRANCIS COLLEGE, GUIHULNGAN, NEGROS ORIENTAL, INC."
    },
    {
        "id": "07060",
        "college": "ST. JOSEPH COLLEGE OF CANLAON, INC."
    },
    {
        "id": "07061",
        "college": "ST. JOSEPH SEMINARY COLLEGE, INC."
    },
    {
        "id": "07062",
        "college": "ST. PAUL UNIVERSITY DUMAGUETE, INC."
    },
    {
        "id": "07063",
        "college": "ST. THERESA'S COLLEGE OF CEBU"
    },
    {
        "id": "07064",
        "college": "SALAZAR COLLEGES OF SCIENCE AND INSTITUTE OF TECHNOLOGY, INC."
    },
    {
        "id": "07065",
        "college": "SAN CARLOS SEMINARY COLLEGE"
    },
    {
        "id": "07067",
        "college": "NEGROS ORIENTAL STATE UNIVERSITY-SIATON CAMPUS"
    },
    {
        "id": "07068",
        "college": "SILLIMAN UNIVERSITY"
    },
    {
        "id": "07069",
        "college": "SOUTHWESTERN UNIVERSITY, INC."
    },
    {
        "id": "07070",
        "college": "ST. CATHERINE'S COLLEGE, INC."
    },
    {
        "id": "07071",
        "college": "SOUTHWESTERN UNIVERSITY-MATIAS H. AZNAR MEMORIAL COLLEGE OF MEDICINE"
    },
    {
        "id": "07072",
        "college": "UNIVERSITY OF THE VISAYAS- TOLEDO"
    },
    {
        "id": "07074",
        "college": "TRINIDAD MUNICIPAL COLLEGE"
    },
    {
        "id": "07075",
        "college": "UNIVERSITY OF BOHOL"
    },
    {
        "id": "07077",
        "college": "UNIVERSITY OF CEBU, INC."
    },
    {
        "id": "07078",
        "college": "UNIVERSITY OF SAN CARLOS"
    },
    {
        "id": "07079",
        "college": "UNIVERSITY OF SAN JOSE- RECOLETOS, INC."
    },
    {
        "id": "07080",
        "college": "UNIVERSITY OF SOUTHERN PHILIPPINES FOUNDATION, INC."
    },
    {
        "id": "07081",
        "college": "UNIVERSITY OF THE VISAYAS, INC."
    },
    {
        "id": "07082",
        "college": "UNIVERSITY OF THE PHILIPPINES CEBU"
    },
    {
        "id": "07083",
        "college": "QUEZON MEMORIAL INSTITUTE OF SIQUIJOR, INC."
    },
    {
        "id": "07084",
        "college": "VELEZ COLLEGE"
    },
    {
        "id": "07085",
        "college": "VILLAFLORES COLLEGE, INC."
    },
    {
        "id": "07086",
        "college": "CEBU TECHNOLOGICAL UNIVERSITY-CARMEN CAMPUS"
    },
    {
        "id": "07088",
        "college": "BATUAN COLLEGES, INC."
    },
    {
        "id": "07089",
        "college": "DON BOSCO TECHNICAL COLLEGE- CEBU, INC."
    },
    {
        "id": "07090",
        "college": "NEGROS MARITIME COLLEGE FOUNDATION, INC."
    },
    {
        "id": "07091",
        "college": "ROYAL CHRISTIAN COLLEGE"
    },
    {
        "id": "07092",
        "college": "UNIVERSITY OF CEBU- LAPULAPU AND MANDAUE, INC."
    },
    {
        "id": "07093",
        "college": "ASIAN COLLEGE OF SCIENCE AND TECHNOLOGY- DUMAGUETE"
    },
    {
        "id": "07094",
        "college": "DE LA SALLE ANDRES SORIANO MEMORIAL COLLEGE, INC."
    },
    {
        "id": "07095",
        "college": "BANTAYAN SOUTHERN INSTITUTE, INC."
    },
    {
        "id": "07097",
        "college": "MOUNT MORIAH COLLEGE"
    },
    {
        "id": "07098",
        "college": "PRESBYTERIAN THEOLOGICAL COLLEGE"
    },
    {
        "id": "07099",
        "college": "STI COLLEGE CEBU, INC."
    },
    {
        "id": "07100",
        "college": "VISAYAN NAZARENE BIBLE COLLEGE, INC."
    },
    {
        "id": "07101",
        "college": "BOHOL ISLAND STATE UNIVERSITY - BILAR"
    },
    {
        "id": "07102",
        "college": "BOHOL NORTHERN STAR COLLEGE, INC."
    },
    {
        "id": "07103",
        "college": "CBD COLLEGE, INC."
    },
    {
        "id": "07104",
        "college": "CONSOLATRIX COLLEGE OF TOLEDO CITY, INC."
    },
    {
        "id": "07106",
        "college": "EVANGELICAL THEOLOGICAL COLLEGE OF THE PHILIPPINES"
    },
    {
        "id": "07107",
        "college": "ST. LOUISE DE MARILLAC COLLEGE OF BOGO"
    },
    {
        "id": "07109",
        "college": "SEMINARYO MAYOR DE SAN CARLOS"
    },
    {
        "id": "07110",
        "college": "ADVANCED INSTITUTE OF TECHNOLOGY"
    },
    {
        "id": "07111",
        "college": "COLLEGIUM SOCIETATIS ANGELI PACIS"
    },
    {
        "id": "07113",
        "college": "CENTRE FOR INTERNATIONAL EDUCATION GLOBAL COLLEGES"
    },
    {
        "id": "07114",
        "college": "BIT INTERNATIONAL COLLEGE- CARMEN, INC."
    },
    {
        "id": "07115",
        "college": "AMA COMPUTER COLLEGE- DUMAGUETE CITY"
    },
    {
        "id": "07117",
        "college": "UNIVERSITY OF THE VISAYAS- DANAO CAMPUS"
    },
    {
        "id": "07118",
        "college": "NEGROS COLLEGE, INC."
    },
    {
        "id": "07119",
        "college": "BENEDICTO COLLEGE, INC."
    },
    {
        "id": "07120",
        "college": "NORTHEASTERN CEBU COLLEGES, INC."
    },
    {
        "id": "07121",
        "college": "BOHOL ISLAND STATE UNIVERSITY - CLARIN"
    },
    {
        "id": "07124",
        "college": "ST. PAUL COLLEGE FOUNDATION-MANDAUE"
    },
    {
        "id": "07127",
        "college": "UNIVERSITY OF CEBU- BANILAD, INC."
    },
    {
        "id": "07128",
        "college": "BOHOL NORTHWESTERN COLLEGES, INC."
    },
    {
        "id": "07130",
        "college": "CEBU SACRED HEART COLLEGE"
    },
    {
        "id": "07131",
        "college": "LARMEN DE GUIA MEMORIAL COLLEGE, INC."
    },
    {
        "id": "07133",
        "college": "INTERFACE COMPUTER COLLEGE"
    },
    {
        "id": "07134",
        "college": "MARY'S CHILDREN FORMATION COLLEGE"
    },
    {
        "id": "07135",
        "college": "ROGATIONIST SEMINARY COLLEGE- CEBU, INC."
    },
    {
        "id": "07136",
        "college": "COLEGIO DE SAN ANTONIO DE PADUA"
    },
    {
        "id": "07137",
        "college": "CRISTAL E-COLLEGE-TAGBILARAN"
    },
    {
        "id": "07138",
        "college": "STI COLLEGE BOHOL, INC."
    },
    {
        "id": "07139",
        "college": "UNIVERSITY OF THE VISAYAS- MINGLANILLA CAMPUS"
    },
    {
        "id": "07140",
        "college": "BOHOL WISDOM SCHOOL, INC."
    },
    {
        "id": "07141",
        "college": "BUENAVISTA COMMUNITY COLLEGE"
    },
    {
        "id": "07142",
        "college": "TALISAY CITY COLLEGE"
    },
    {
        "id": "07143",
        "college": "CENTRAL PHILIPPINE BIBLE COLLEGE"
    },
    {
        "id": "07144",
        "college": "CEBU MARY IMMACULATE COLLEGE"
    },
    {
        "id": "07145",
        "college": "ACLC COLLEGE OF MANDAUE"
    },
    {
        "id": "07147",
        "college": "IMMANUEL BIBLE COLLEGE"
    },
    {
        "id": "07148",
        "college": "TRADE-TECH INTERNATIONAL SCIENCE INSTITUTE"
    },
    {
        "id": "07149",
        "college": "CRISTAL E-COLLEGE, INC."
    },
    {
        "id": "07151",
        "college": "CORDOVA PUBLIC COLLEGE"
    },
    {
        "id": "07152",
        "college": "PROFESSIONAL ACADEMY OF THE PHILIPPINES"
    },
    {
        "id": "07153",
        "college": "LA CONSOLACION COLLEGE, LILOAN, CEBU, INC."
    },
    {
        "id": "07154",
        "college": "STO. TOMAS COLLEGE, DANAO CITY, INC."
    },
    {
        "id": "07155",
        "college": "MADRIDEJOS COMMUNITY COLLEGE"
    },
    {
        "id": "07156",
        "college": "MICROSYSTEMS INTERNATIONAL INSTITUTE OF TECHNOLOGY, INC."
    },
    {
        "id": "07157",
        "college": "METRO DUMAGUETE COLLEGE"
    },
    {
        "id": "07158",
        "college": "UNIVERSITY OF THE VISAYAS- DALAGUETE CAMPUS"
    },
    {
        "id": "07162",
        "college": "MAXINO COLLEGE-DUMAGUETE"
    },
    {
        "id": "07163",
        "college": "LA CONSOLACION COLLEGE OF BAIS CITY, INC."
    },
    {
        "id": "07164",
        "college": "MANDAUE CITY COLLEGE"
    },
    {
        "id": "07165",
        "college": "LYCEUM OF CEBU, INC."
    },
    {
        "id": "07166",
        "college": "GOLDEN SUCCESS COLLEGE, INC."
    },
    {
        "id": "07167",
        "college": "ACLC-TAGBILARAN"
    },
    {
        "id": "07168",
        "college": "ST. CECILIA'S COLLEGE- CEBU, INC."
    },
    {
        "id": "07170",
        "college": "CONSOLACION COMMUNITY COLLEGE"
    },
    {
        "id": "07171",
        "college": "SIBONGA COMMUNITY COLLEGE"
    },
    {
        "id": "07172",
        "college": "BOHOL ISLAND STATE UNIVERSITY-BALILIHAN CAMPUS"
    },
    {
        "id": "07174",
        "college": "LAPU-LAPU CITY COLLEGE"
    },
    {
        "id": "07175",
        "college": "SAINT LOUIS COLLEGE -CEBU"
    },
    {
        "id": "07176",
        "college": "MARY OUR HELP TECHNICAL INSTITUTE FOR WOMEN (CEBU), INC."
    },
    {
        "id": "07177",
        "college": "CARMELITE COLLEGE OF SIQUIJOR, INC."
    },
    {
        "id": "07178",
        "college": "ROSEMONT HILLS MONTESSORI COLLEGE, INC."
    },
    {
        "id": "07180",
        "college": "SALAZAR COLLEGES OF SCIENCE AND INSTITUTE OF TECHNOLOGY, INC. - MADRIDEJOS"
    },
    {
        "id": "07181",
        "college": "TABOR HILLS COLLEGE"
    },
    {
        "id": "07182",
        "college": "CARCAR CITY COLLEGE"
    },
    {
        "id": "07183",
        "college": "RIZWOODS COLLEGES, INC."
    },
    {
        "id": "07184",
        "college": "INFORMATICS COLLEGE CEBU"
    },
    {
        "id": "07185",
        "college": "BOHOL INTERNATIONAL LEARNING COLLEGE, INC."
    },
    {
        "id": "07186",
        "college": "STI COLLEGE DUMAGUETE, INC."
    },
    {
        "id": "07187",
        "college": "UNIVERSITY OF CEBU COLLEGE OF MEDICINE FOUNDATION"
    },
    {
        "id": "07188",
        "college": "BENTHEL ASIA SCHOOL OF TECHNOLOGY"
    },
    {
        "id": "07189",
        "college": "SALAZAR COLLEGES OF SCIENCE AND INSTITUTE OF TECHNOLOGY-TALISAY CITY"
    },
    {
        "id": "07190",
        "college": "RIZWOODS COLLEGES, INC. - MACTAN"
    },
    {
        "id": "07191",
        "college": "STO. NI\u00d1O MACTAN COLLEGE"
    },
    {
        "id": "07192",
        "college": "ASIAN COLLEGE OF TECHNOLOGY INTERNATIONAL EDUCATIONAL FOUNDATION, INC."
    },
    {
        "id": "07193",
        "college": "TALIBON POLYTECHNIC COLLEGE"
    },
    {
        "id": "08001",
        "college": "ABUYOG COMMUNITY COLLEGE"
    },
    {
        "id": "08002",
        "college": "ASIAN DEVELOPMENT FOUNDATION COLLEGE"
    },
    {
        "id": "08005",
        "college": "BILIRAN PROVINCE STATE UNIVERSITY-BILIRAN CAMPUS"
    },
    {
        "id": "08006",
        "college": "EASTERN SAMAR STATE UNIVERSITY-CAN-AVID CAMPUS"
    },
    {
        "id": "08007",
        "college": "EASTERN VISAYAS STATE UNIVERSITY-CARIGARA CAMPUS"
    },
    {
        "id": "08008",
        "college": "CHRIST THE KING COLLEGE-CALBAYOG CITY"
    },
    {
        "id": "08009",
        "college": "THE COLLEGE OF MAASIN"
    },
    {
        "id": "08011",
        "college": "DR. V. ORESTES ROMUALDEZ EDUCATIONAL FOUNDATION"
    },
    {
        "id": "08012",
        "college": "DO\u00d1A REMEDIOS TRINIDAD-ROMUALDEZ MEDICAL FOUNDATION"
    },
    {
        "id": "08013",
        "college": "EASTERN SAMAR STATE UNIVERSITY"
    },
    {
        "id": "08014",
        "college": "EASTERN SAMAR STATE UNIVERSITY-GUIUAN CAMPUS"
    },
    {
        "id": "08015",
        "college": "FRANCISCAN COLLEGE OF THE IMMACULATE CONCEPTION"
    },
    {
        "id": "08017",
        "college": "HOLY INFANT COLLEGE"
    },
    {
        "id": "08018",
        "college": "VISAYAS STATE UNIVERSITY-ISABEL CAMPUS"
    },
    {
        "id": "08019",
        "college": "UNIVERSITY OF EASTERN PHILIPPINES-LAOANG CAMPUS"
    },
    {
        "id": "08020",
        "college": "LEYTE COLLEGES"
    },
    {
        "id": "08021",
        "college": "EASTERN VISAYAS STATE UNIVERSITY"
    },
    {
        "id": "08022",
        "college": "VISAYAS STATE UNIVERSITY-VILLABA CAMPUS"
    },
    {
        "id": "08023",
        "college": "LEYTE NORMAL UNIVERSITY"
    },
    {
        "id": "08024",
        "college": "EASTERN VISAYAS STATE UNIVERSITY-TANAUAN CAMPUS"
    },
    {
        "id": "08025",
        "college": "VISAYAS STATE UNIVERSITY-ALANG-ALANG CAMPUS"
    },
    {
        "id": "08026",
        "college": "VISAYAS STATE UNIVERSITY-TOLOSA CAMPUS"
    },
    {
        "id": "08030",
        "college": "BILIRAN PROVINCE STATE UNIVERSITY"
    },
    {
        "id": "08031",
        "college": "NORTHERN LEYTE COLLEGE"
    },
    {
        "id": "08032",
        "college": "PALOMPON INSTITUTE OF TECHNOLOGY"
    },
    {
        "id": "08033",
        "college": "UNIVERSITY OF EASTERN PHILIPPINES-CATUBIG CAMPUS"
    },
    {
        "id": "08034",
        "college": "SOUTHERN LEYTE STATE UNIVERSITY-BONTOC CAMPUS"
    },
    {
        "id": "08035",
        "college": "ST. MARY'S COLLEGE OF CATBALOGAN"
    },
    {
        "id": "08036",
        "college": "SACRED HEART SEMINARY"
    },
    {
        "id": "08037",
        "college": "SAINT FRANCIS COLLEGE"
    },
    {
        "id": "08038",
        "college": "SAINT JOSEPH COLLEGE"
    },
    {
        "id": "08039",
        "college": "ST. MARY'S COLLEGE OF BORONGAN"
    },
    {
        "id": "08040",
        "college": "ST. PETER'S COLLEGE OF ORMOC"
    },
    {
        "id": "08041",
        "college": "SAINT VINCENT DE PAUL COLLEGE SEMINARY"
    },
    {
        "id": "08042",
        "college": "SAMAR COLLEGES"
    },
    {
        "id": "08043",
        "college": "NORTHWEST SAMAR STATE UNIVERSITY-SAN JORGE CAMPUS"
    },
    {
        "id": "08044",
        "college": "SAMAR STATE UNIVERSITY-MERCEDES CAMPUS"
    },
    {
        "id": "08045",
        "college": "SAMAR STATE UNIVERSITY"
    },
    {
        "id": "08045b",
        "college": "SAMAR STATE UNIVERSITY-BASEY CAMPUS"
    },
    {
        "id": "08046",
        "college": "SOUTHERN LEYTE STATE UNIVERSITY-SAN JUAN CAMPUS"
    },
    {
        "id": "08047",
        "college": "COLEGIO DE SAN LORENZO RUIZ DE MANILA OF NORTHERN SAMAR"
    },
    {
        "id": "08048",
        "college": "SOUTHERN LEYTE STATE UNIVERSITY-HINUNANGAN CAMPUS"
    },
    {
        "id": "08049",
        "college": "SOUTHERN LEYTE STATE UNIVERSITY"
    },
    {
        "id": "08050",
        "college": "EASTERN SAMAR STATE UNIVERSITY-SALCEDO CAMPUS"
    },
    {
        "id": "08052",
        "college": "SAINT PAUL SCHOOL OF PROFESSIONAL STUDIES"
    },
    {
        "id": "08053",
        "college": "SAINT THOMAS AQUINAS COLLEGE"
    },
    {
        "id": "08054",
        "college": "STO. NI\u00d1O COLLEGE OF ORMOC"
    },
    {
        "id": "08055",
        "college": "NORTHWEST SAMAR STATE UNIVERSITY"
    },
    {
        "id": "08056",
        "college": "SOUTHERN LEYTE STATE UNIVERSITY-TOMAS OPPUS CAMPUS"
    },
    {
        "id": "08057",
        "college": "UNIVERSITY OF EASTERN PHILIPPINES"
    },
    {
        "id": "08058",
        "college": "UNIVERSITY OF THE PHILIPPINES IN THE VISAYAS TACLOBAN COLLEGE"
    },
    {
        "id": "08059",
        "college": "VISAYAS STATE UNIVERSITY"
    },
    {
        "id": "08060",
        "college": "WESTERN LEYTE COLLEGE OF ORMOC CITY"
    },
    {
        "id": "08061",
        "college": "EASTERN VISAYAS STATE UNIVERSITY-BURAUEN CAMPUS"
    },
    {
        "id": "08067",
        "college": "JE MONDEJAR COMPUTER COLLEGE"
    },
    {
        "id": "08068",
        "college": "MATER DIVINAE GRATIAE COLLEGE"
    },
    {
        "id": "08069",
        "college": "PALOMPON INSTITUTE OF TECHNOLOGY-TABANGO CAMPUS"
    },
    {
        "id": "08072",
        "college": "OUR LADY OF MERCY COLLEGE"
    },
    {
        "id": "08073",
        "college": "BATO INSTITUTE OF SCIENCE AND TECHNOLOGY"
    },
    {
        "id": "08074",
        "college": "HOLY CROSS COLLEGE OF CARIGARA"
    },
    {
        "id": "08083",
        "college": "STI COLLEGE-ORMOC"
    },
    {
        "id": "08085",
        "college": "EASTERN VISAYAS STATE UNIVERSITY-ORMOC CAMPUS"
    },
    {
        "id": "08086",
        "college": "EASTERN VISAYAS CENTRAL COLLEGES"
    },
    {
        "id": "08087",
        "college": "AMA COMPUTER COLLEGE-TACLOBAN CITY"
    },
    {
        "id": "08088",
        "college": "SAINT SCHOLASTICA'S COLLEGE-TACLOBAN"
    },
    {
        "id": "08091",
        "college": "ABE INTERNATIONAL COLLEGE OF BUSINESS AND ECONOMICS-TACLOBAN CITY"
    },
    {
        "id": "08092",
        "college": "SAINT MICHAEL COLLEGE OF HINDANG"
    },
    {
        "id": "08093",
        "college": "HOLY SPIRIT COLLEGE FOUNDATION OF LEYTE"
    },
    {
        "id": "08094",
        "college": "MONTANO LAMBERTE GO COLLEGEOF LEARNING"
    },
    {
        "id": "08095",
        "college": "NORTHERN SAMAR COLLEGES"
    },
    {
        "id": "08096",
        "college": "ASIA COLLEGE OF ADVANCE STUDIES IN ARTS, SCIENCES AND TECHNOLOGY"
    },
    {
        "id": "08100",
        "college": "ST. JOHN THE EVANGELIST SCHOOL OF THEOLOGY"
    },
    {
        "id": "08101",
        "college": "COLEGIO DE SAN JUAN SAMAR"
    },
    {
        "id": "08102",
        "college": "COLEGIO DE STA. LOURDES OF LEYTE FOUNDATION"
    },
    {
        "id": "08103",
        "college": "EAST PACIFIC COMPUTER COLLEGE"
    },
    {
        "id": "08104",
        "college": "COLEGIO DE LA SALLE FONDATION DE TACLOBAN"
    },
    {
        "id": "08105",
        "college": "HOLY VIRGIN OF SALVACION FOUNDATION COLLEGE"
    },
    {
        "id": "08107",
        "college": "SAN LORENZO RUIZ COLLEGE OF ORMOC"
    },
    {
        "id": "08108",
        "college": "ACLC COLLEGE-TACLOBAN CITY"
    },
    {
        "id": "08110",
        "college": "COLEGIO DE LAS NAVAS"
    },
    {
        "id": "08111",
        "college": "EASTERN SAMAR STATE UNIVERSITY-MAYDOLONG CAMPUS"
    },
    {
        "id": "08112",
        "college": "CALBIGA WESTERN SAMAR COLLEGE"
    },
    {
        "id": "08113",
        "college": "SAMAR STATE UNIVERSITY-PARANAS CAMPUS"
    },
    {
        "id": "08116",
        "college": "ACLC COLLEGE-ORMOC"
    },
    {
        "id": "08117",
        "college": "SOUTHERN LEYTE STATE UNIVERSITY-MAASIN CAMPUS"
    },
    {
        "id": "08144",
        "college": "TAN TING BING MEMORIAL COLLEGES FOUNDATION"
    },
    {
        "id": "08145",
        "college": "GLOBAL SCHOOL FOR TECHNOLOGICAL STUDIES"
    },
    {
        "id": "08146",
        "college": "VISAYAS CHRISTIAN INSTITUTE OF TECHNOLOGY"
    },
    {
        "id": "08147",
        "college": "BURAUEN COMMUNITY COLLEGE"
    },
    {
        "id": "09001",
        "college": "ANDRES BONIFACIO COLLEGE"
    },
    {
        "id": "09002",
        "college": "ATENEO DE ZAMBOANGA UNIVERSITY"
    },
    {
        "id": "09003",
        "college": "BASILAN STATE COLLEGE"
    },
    {
        "id": "09003a",
        "college": "BASILAN STATE COLLEGE-LAMITAN"
    },
    {
        "id": "09003b",
        "college": "BASILAN STATE COLLEGE-MALUSO"
    },
    {
        "id": "09003c",
        "college": "BASILAN STATE COLLEGE-STA. CLARA"
    },
    {
        "id": "09004",
        "college": "BRENT HOSPITAL AND COLLEGES"
    },
    {
        "id": "09005",
        "college": "CLARET COLLEGE OF ISABELA"
    },
    {
        "id": "09006",
        "college": "DMC COLLEGE FOUNDATION"
    },
    {
        "id": "09008",
        "college": "DR. AURELIO MENDOZA MEMORIAL COLLEGES"
    },
    {
        "id": "09009",
        "college": "IMMACULATE CONCEPTION ARCHDIOCESAN SCHOOL"
    },
    {
        "id": "09010",
        "college": "JUAN S. ALANO MEMORIAL SCHOOL"
    },
    {
        "id": "09012",
        "college": "JOSE RIZAL MEMORIAL STATE UNIVERSITY-KATIPUNAN CAMPUS"
    },
    {
        "id": "09014",
        "college": "MARIAN COLLEGE"
    },
    {
        "id": "09016",
        "college": "BLANCIA COLLEGE FOUNDATION"
    },
    {
        "id": "09017",
        "college": "PHILIPPINE ADVENT COLLEGE"
    },
    {
        "id": "09018",
        "college": "PILAR COLEGE OF ZAMBOANGA CITY"
    },
    {
        "id": "09019",
        "college": "RIZAL MEMORIAL INSTITUTE OF DAPITAN CITY"
    },
    {
        "id": "09020",
        "college": "SAINT COLUMBAN COLLEGE"
    },
    {
        "id": "09021",
        "college": "ST. JOHN COLLEGE OF BUUG FOUNDATION"
    },
    {
        "id": "09022",
        "college": "SAINT JOSEPH COLLEGE OF SINDANGAN INCORPORATED"
    },
    {
        "id": "09023",
        "college": "ST. VINCENT'S COLLEGE INCORPORATED"
    },
    {
        "id": "09024",
        "college": "SAINT ESTANISLAO KOSTKA COLLEGE"
    },
    {
        "id": "09026",
        "college": "SOUTHERN MINDANAO COLLEGE-AGRO TECH"
    },
    {
        "id": "09027",
        "college": "SOUTHERN CITY COLLEGES"
    },
    {
        "id": "09028",
        "college": "SOUTHERN MINDANAO COLLEGES"
    },
    {
        "id": "09029",
        "college": "SOUTHERN PHILIPPINE COLLEGE, INC."
    },
    {
        "id": "09030",
        "college": "WESTERN MINDANAO STATE UNIVERSITY"
    },
    {
        "id": "09030a",
        "college": "WESTERN MINDANAO STATE UNIVERSITY-ALICIA"
    },
    {
        "id": "09030b",
        "college": "WESTERN MINDANAO STATE UNIVERSITY-AURORA"
    },
    {
        "id": "09030c",
        "college": "WESTERN MINDANAO STATE UNIVERSITY-DIPLAHAN"
    },
    {
        "id": "09030d",
        "college": "WESTERN MINDANAO STATE UNIVERSITY-IMELDA"
    },
    {
        "id": "09030e",
        "college": "WESTERN MINDANAO STATE UNIVERSITY-IPIL"
    },
    {
        "id": "09030f",
        "college": "WESTERN MINDANAO STATE UNIVERSITY-MABUHAY"
    },
    {
        "id": "09030g",
        "college": "WESTERN MINDANAO STATE UNIVERSITY-MALANGAS"
    },
    {
        "id": "09030h",
        "college": "WESTERN MINDANAO STATE UNIVERSITY-MOLAVE"
    },
    {
        "id": "09030i",
        "college": "WESTERN MINDANAO STATE UNIVERSITY-OLUTANGA"
    },
    {
        "id": "09030j",
        "college": "WESTERN MINDANAO STATE UNIVERSITY-PAGADIAN"
    },
    {
        "id": "09030l",
        "college": "WESTERN MINDANAO STATE UNIVERSITY-SIAY"
    },
    {
        "id": "09030m",
        "college": "WESTERN MINDANAO STATE UNIVERSITY-TUNGAWAN"
    },
    {
        "id": "09030n",
        "college": "WESTERN MINDANAO STATE UNIVERSITY-NAGA"
    },
    {
        "id": "09030o",
        "college": "WESTERN MINDANAO STATE UNIVERSITY-CURUAN"
    },
    {
        "id": "09031",
        "college": "UNIVERSIDAD DE ZAMBOANGA"
    },
    {
        "id": "09032",
        "college": "ZAMBOANGA CITY STATE POLYTECHNIC COLLEGE"
    },
    {
        "id": "09035",
        "college": "ZAMBOANGA STATE COLLEGE OF MARINE SCIENCES AND TECHNOLOGY"
    },
    {
        "id": "09036",
        "college": "JOSEFINA H. CERILLES STATE COLLEGE"
    },
    {
        "id": "09036a",
        "college": "JOSEFINA H. CERILLES STATE COLLEGE - BAYOG"
    },
    {
        "id": "09036b",
        "college": "JOSEFINA H. CERILLES STATE COLLEGE - DIMATALING"
    },
    {
        "id": "09036c",
        "college": "JOSEFINA H. CERILLES STATE COLLEGE - JOSEFINA"
    },
    {
        "id": "09036d",
        "college": "JOSEFINA H. CERILLES STATE COLLEGE - KUMALARANG"
    },
    {
        "id": "09036e",
        "college": "JOSEFINA H. CERILLES STATE COLLEGE - LAPUYAN"
    },
    {
        "id": "09036f",
        "college": "JOSEFINA H. CERILLES STATE COLLEGE - MAHAYAG"
    },
    {
        "id": "09036g",
        "college": "JOSEFINA H. CERILLES STATE COLLEGE - MARGOSATUBIG"
    },
    {
        "id": "09036h",
        "college": "JOSEFINA H. CERILLES STATE COLLEGE - MIDSALIP"
    },
    {
        "id": "09036i",
        "college": "JOSEFINA H. CERILLES STATE COLLEGE - PAGADIAN"
    },
    {
        "id": "09036j",
        "college": "JOSEFINA H. CERILLES STATE COLLEGE - RAMON MAGSAYSAY"
    },
    {
        "id": "09036k",
        "college": "JOSEFINA H. CERILLES STATE COLLEGE - SAN PABLO"
    },
    {
        "id": "09036l",
        "college": "JOSEFINA H. CERILLES STATE COLLEGE - TAMBULIG"
    },
    {
        "id": "09036m",
        "college": "JOSEFINA H. CERILLES STATE COLLEGE - TIGBAO"
    },
    {
        "id": "09036n",
        "college": "JOSEFINA H. CERILLES STATE COLLEGE - TUKURAN"
    },
    {
        "id": "09036o",
        "college": "JOSEFINA H. CERILLES STATE COLLEGE - VINCENZO SAGUN"
    },
    {
        "id": "09036p",
        "college": "JOSEFINA H. CERILLES STATE COLLEGE - TABINA"
    },
    {
        "id": "09036q",
        "college": "JOSEFINA H. CERILLES STATE COLLEGE - DUMINGAG"
    },
    {
        "id": "09036r",
        "college": "JOSEFINA H. CERILLES STATE COLLEGE - GUIPOS"
    },
    {
        "id": "09036s",
        "college": "JOSEFINA H. CERILLES STATE COLLEGE - SOMINOT"
    },
    {
        "id": "09036t",
        "college": "JOSEFINA H. CERILLES STATE COLLEGE - MOLAVE ANNEX"
    },
    {
        "id": "09036u",
        "college": "JOSEFINA H. CERILLES STATE COLLEGE - AURORA ANNEX"
    },
    {
        "id": "09039",
        "college": "STI COLLEGE-ZAMBOANGA"
    },
    {
        "id": "09041",
        "college": "MEDINA COLLEGE-PAGADIAN"
    },
    {
        "id": "09042",
        "college": "ZAMBOANGA DEL SUR MARITIME INSTITUTE OF TECHNOLOGY"
    },
    {
        "id": "09043",
        "college": "PAGADIAN CAPITOL COLLEGE"
    },
    {
        "id": "09046",
        "college": "AURORA PIONEERS MEMORIAL COLLEGE"
    },
    {
        "id": "09047",
        "college": "DIPOLOG CITY INSTITUTE OF TECHNOLOGY"
    },
    {
        "id": "09048",
        "college": "JOSE RIZAL MEMORIAL STATE UNIVERSITY - MAIN"
    },
    {
        "id": "09049",
        "college": "EBENEZER BIBLE COLLEGE AND SEMINARY"
    },
    {
        "id": "09050",
        "college": "ST. MARY'S COLLEGE OF LABASON"
    },
    {
        "id": "09051",
        "college": "JOSEFINA H. CERILLES STATE COLLEGE-CANUTO M.S. ENERIO COLLEGE OF ARTS AND TRADES"
    },
    {
        "id": "09053",
        "college": "JOSE RIZAL MEMORIAL STATE UNIVERSITY-DIPOLOG"
    },
    {
        "id": "09054",
        "college": "JOSE RIZAL MEMORIAL STATE UNIVERSITY-SIOCON"
    },
    {
        "id": "09055",
        "college": "AMA COMPUTER COLLEGE-ZAMBOANGA CITY"
    },
    {
        "id": "09056",
        "college": "COLEGIO DE SAN FRANCISCO JAVIER OF RIZAL ZAMBOANGA DEL NORTE"
    },
    {
        "id": "09058",
        "college": "COMPUTER TECHNOLOGIES INSTITUTE OF ZAMBOANGA CITY"
    },
    {
        "id": "09058a",
        "college": "COMPUTER TECHNOLOGIES INSTITUTE OF BASILAN"
    },
    {
        "id": "09059",
        "college": "HMIJ FOUNDATION PHILIPPINE ISLAMIC COLLEGE"
    },
    {
        "id": "09060",
        "college": "MINDANAO STATE UNIVERSITY-BUUG COLLEGE"
    },
    {
        "id": "09061",
        "college": "EASTERN MINDANAO COLLEGE OF TECHNOLOGY"
    },
    {
        "id": "09062",
        "college": "UNIVERSIDAD DE ZAMBOANGA-IPIL"
    },
    {
        "id": "09065",
        "college": "MEDINA COLLEGE-IPIL"
    },
    {
        "id": "09068",
        "college": "PHILIPPINE TECHNOLOGICAL AND MARINE SCIENCES-ZAMBOANGA DEL SUR"
    },
    {
        "id": "09069",
        "college": "WESTERN MINDANAO FOUNDATION COLLEGE"
    },
    {
        "id": "09070",
        "college": "SOUTHERN PENINSULA COLLEGE"
    },
    {
        "id": "09071",
        "college": "LUCAN CENTRAL COLLEGES"
    },
    {
        "id": "09072",
        "college": "SIBUGAY TECHNICAL INSTITUTE"
    },
    {
        "id": "09074",
        "college": "UNIVERSIDAD DE ZAMBOANGA - PAGADIAN"
    },
    {
        "id": "09076",
        "college": "AIM HIGH COLLEGE"
    },
    {
        "id": "09077",
        "college": "AVE MARIA COLLEGE"
    },
    {
        "id": "09078",
        "college": "BASILAN STATE COLLEGE-TIPO-TIPO"
    },
    {
        "id": "09079",
        "college": "HYRONS COLLEGE PHILIPPINES"
    },
    {
        "id": "09080",
        "college": "JOSE RIZAL MEMORIAL STATE UNIVERSITY-SIBUCO"
    },
    {
        "id": "09081",
        "college": "JOSE RIZAL MEMORIAL STATE UNIVERSITY-TAMPILISAN"
    },
    {
        "id": "09083",
        "college": "NUEVO ZAMBOANGA COLLEGE"
    },
    {
        "id": "09084",
        "college": "PASTOR BONUS SEMINARY"
    },
    {
        "id": "09085",
        "college": "PHILIPPINE ADVENT COLLEGE-SALUG"
    },
    {
        "id": "09086",
        "college": "ZAMBOANGA CITY STATE POLYTECHNIC COLLEGE - KABASALAN"
    },
    {
        "id": "09087",
        "college": "YLLANA BAY VIEW COLLEGE"
    },
    {
        "id": "09088",
        "college": "STI PAGADIAN"
    },
    {
        "id": "09089",
        "college": "ALHADEETHA MINDANAO COLLEGE"
    },
    {
        "id": "09090",
        "college": "ZAMBOANGA DEL SUR PROVINCIAL GOVERNMENT COLLEGE"
    },
    {
        "id": "09091",
        "college": "ZAMBOANGA CITY STATE POLYTECHNIC COLLEGE EXTENSION PROGRAM AT VITALI TECHNICAL VOCATIONAL SCHOOL"
    },
    {
        "id": "09092",
        "college": "ZAMBOANGA CITY STATE POLYTECHNIC COLLEGE EXTENSION PROGRAM AT AYALA TECHNICAL VOCATIONAL SCHOOL"
    },
    {
        "id": "09093",
        "college": "STI COLLEGE - DIPOLOG"
    },
    {
        "id": "09094",
        "college": "ZAMSULA EVERLASTING COLLEGE"
    },
    {
        "id": "09096",
        "college": "OUR LADY OF TRIUMPH INSTITUTE OF TECHNOLOGY, INC."
    },
    {
        "id": "09097",
        "college": "WEST PRIME HORIZON INSTITUTE, INC."
    },
    {
        "id": "10004",
        "college": "AGUSAN COLLEGES"
    },
    {
        "id": "10005",
        "college": "AGUSAN DEL SUR COLLEGE"
    },
    {
        "id": "10006",
        "college": "AGUSAN DEL SUR STATE COLLEGE OF AGRICULTURE AND TECHNOLOGY"
    },
    {
        "id": "10010",
        "college": "ASIAN COLLEGE FOUNDATION"
    },
    {
        "id": "10012",
        "college": "BLESSED MOTHER COLLEGE"
    },
    {
        "id": "10014",
        "college": "BUKIDNON STATE UNIVERSITY"
    },
    {
        "id": "10014a",
        "college": "BUKIDNON STATE UNIVERSITY-ALUBIJID ESC"
    },
    {
        "id": "10014aa",
        "college": "BUKIDNON STATE UNIVERSITY-LIBONA"
    },
    {
        "id": "10014b",
        "college": "BUKIDNON STATE UNIVERSITY-BAUNGON BSU"
    },
    {
        "id": "10014d",
        "college": "BUKIDNON STATE UNIVERSITY-GINGOOG ESC"
    },
    {
        "id": "10014e",
        "college": "BUKIDNON STATE UNIVERSITY-ILIGAN ESC"
    },
    {
        "id": "10014f",
        "college": "BUKIDNON STATE UNIVERSITY-KALILANGAN BSU"
    },
    {
        "id": "10014g",
        "college": "BUKIDNON STATE UNIVERSITY-KINOGUITAN ESC"
    },
    {
        "id": "10014h",
        "college": "BUKIDNON STATE UNIVERSITY-LIBERTAD ESC"
    },
    {
        "id": "10014i",
        "college": "BUKIDNON STATE UNIVERSITY-MAGSAYSAY ESC"
    },
    {
        "id": "10014j",
        "college": "BUKIDNON STATE UNIVERSITY-MANTICAO ESC"
    },
    {
        "id": "10014l",
        "college": "BUKIDNON STATE UNIVERSITY-MEDINA ESC"
    },
    {
        "id": "10014m",
        "college": "BUKIDNON STATE UNIVERSITY-MOGCHS ESC"
    },
    {
        "id": "10014q",
        "college": "BUKIDNON STATE UNIVERSITY-SALAY ESC"
    },
    {
        "id": "10014t",
        "college": "BUKIDNON STATE UNIVERSITY-SUGBONGCOGON ESC"
    },
    {
        "id": "10014v",
        "college": "BUKIDNON STATE UNIVERSITY-TALAKAG BSU"
    },
    {
        "id": "10014w",
        "college": "BUKIDNON STATE UNIVERSITY-TALISAYAN ESC"
    },
    {
        "id": "10014y",
        "college": "BUKIDNON STATE UNIVERSITY-MALITBOG"
    },
    {
        "id": "10014z",
        "college": "BUKIDNON STATE UNIVERSITY-KADINGILAN"
    },
    {
        "id": "10015",
        "college": "BUTUAN CITY COLLEGES"
    },
    {
        "id": "10016",
        "college": "BUTUAN DOCTORS' COLLEGE"
    },
    {
        "id": "10017",
        "college": "CAPITOL UNIVERSITY"
    },
    {
        "id": "10018",
        "college": "CAGAYAN DE ORO COLLEGE"
    },
    {
        "id": "10020",
        "college": "CAMIGUIN POLYTECHNIC STATE COLLEGE"
    },
    {
        "id": "10022",
        "college": "CENTRAL MINDANAO UNIVERSITY"
    },
    {
        "id": "10023",
        "college": "CHRIST THE KING COLLEGE"
    },
    {
        "id": "10024",
        "college": "COLEGIO DE SANTO NI\u00d1O DE JASAAN"
    },
    {
        "id": "10026",
        "college": "DON JOSE ECLEO MEMORIAL FOUNDATION COLLEGE OF SCIENCE AND TECHNOLOGY"
    },
    {
        "id": "10027",
        "college": "ELISA R. OCHOA MEMORIAL NORTHERN MINDANAO SCHOOL OF MIDWIFERY"
    },
    {
        "id": "10029",
        "college": "FATIMA COLLEGE OF CAMIGUIN"
    },
    {
        "id": "10030",
        "college": "GINGOOG CITY COLLEGES, INC."
    },
    {
        "id": "10031",
        "college": "GINGOOG CHRISTIAN COLLEGE"
    },
    {
        "id": "10032",
        "college": "GOV. ALFONSO D. TAN COLLEGE"
    },
    {
        "id": "10034",
        "college": "LA SALLE UNIVERSITY"
    },
    {
        "id": "10036",
        "college": "LICEO DE CAGAYAN UNIVERSITY"
    },
    {
        "id": "10037",
        "college": "LOURDES COLLEGE"
    },
    {
        "id": "10039",
        "college": "MEDINA COLLEGE"
    },
    {
        "id": "10040",
        "college": "MEDINA FOUNDATION COLLEGE"
    },
    {
        "id": "10041",
        "college": "MINDANAO ARTS AND TECHNOLOGICAL INSTITUTE"
    },
    {
        "id": "10043",
        "college": "UNIVERSITY OF SCIENCE AND TECHNOLOGY OF SOUTHERN PHILIPPINES"
    },
    {
        "id": "10043A",
        "college": "UNIVERSITY OF SCIENCE AND TECHNOLOGY OF SOUTHERN PHILIPPINES - JASAAN"
    },
    {
        "id": "10043B",
        "college": "UNIVERSITY OF SCIENCE AND TECHNOLOGY OF SOUTHERN PHILIPPINES - OROQUIETA"
    },
    {
        "id": "10043C",
        "college": "UNIVERSITY OF SCIENCE AND TECHNOLOGY OF SOUTHERN PHILIPPINES - PANAON"
    },
    {
        "id": "10044",
        "college": "MISAMIS INSTITUTE OF TECHNOLOGY"
    },
    {
        "id": "10045",
        "college": "UNIVERSITY OF SCIENCE AND TECHNOLOGY OF SOUTHERN PHILIPPINES - CLAVERIA"
    },
    {
        "id": "10046",
        "college": "MISAMIS UNIVERSITY"
    },
    {
        "id": "10047",
        "college": "MISAMIS UNIVERSITY-OROQUIETA CITY"
    },
    {
        "id": "10049",
        "college": "MOUNTAIN VIEW COLLEGE"
    },
    {
        "id": "10057",
        "college": "NORTHERN MINDANAO COLLEGES"
    },
    {
        "id": "10058",
        "college": "CARAGA STATE UNIVERSITY-CABADBARAN CAMPUS"
    },
    {
        "id": "10059",
        "college": "GOLDEN HERITAGE POLYTECHNIC COLLEGE"
    },
    {
        "id": "10060",
        "college": "CARAGA STATE UNIVERSITY-MAIN CAMPUS"
    },
    {
        "id": "10062",
        "college": "NORTHWESTERN AGUSAN COLLEGES"
    },
    {
        "id": "10063",
        "college": "NORTHWESTERN MINDANAO CHRISTIAN COLLEGE, INC."
    },
    {
        "id": "10066",
        "college": "PHILIPPINE COLLEGE FOUNDATION"
    },
    {
        "id": "10067",
        "college": "PILGRIM CHRISTIAN COLLEGE"
    },
    {
        "id": "10068",
        "college": "PHILIPPINE NORMAL UNIVERSITY-MINDANAO CAMPUS"
    },
    {
        "id": "10069",
        "college": "QUEZON INSTITUTE OF TECHNOLOGY"
    },
    {
        "id": "10070",
        "college": "SACRED HEART COLLEGE OF CALAMBA, INC."
    },
    {
        "id": "10071",
        "college": "SAINT FRANCIS XAVIER COLLEGE"
    },
    {
        "id": "10072",
        "college": "ST. JOHN VIANNEY THEOLOGICAL SEMINARY"
    },
    {
        "id": "10073",
        "college": "SAINT JOSEPH INSTITUTE OF TECHNOLOGY"
    },
    {
        "id": "10074",
        "college": "ST. JUDE THADDEUS INSTITUTE OF TECHNOLOGY"
    },
    {
        "id": "10075",
        "college": "ST. PETER'S COLLEGE OF MISAMIS ORIENTAL, INC."
    },
    {
        "id": "10076",
        "college": "ST. RITA'S COLLEGE OF BALINGASAG"
    },
    {
        "id": "10077",
        "college": "SAN AGUSTIN INSTITUTE OF TECHNOLOGY"
    },
    {
        "id": "10078",
        "college": "SAN FRANCISCO COLLEGES"
    },
    {
        "id": "10079",
        "college": "SAN ISIDRO COLLEGE"
    },
    {
        "id": "10080",
        "college": "ST. PAUL UNIVERSITY SURIGAO"
    },
    {
        "id": "10081",
        "college": "SOUTHERN BUKIDNON FOUNDATION ACADEMY"
    },
    {
        "id": "10082",
        "college": "SOUTHERN CAPITAL COLLEGES"
    },
    {
        "id": "10083",
        "college": "SOUTHERN DE ORO PHILIPPINES COLLEGE"
    },
    {
        "id": "10085",
        "college": "STELLA MARIS COLLEGE"
    },
    {
        "id": "10087",
        "college": "SURIGAO STATE COLLEGE OF TECHNOLOGY-MAIN"
    },
    {
        "id": "10088",
        "college": "SURIGAO EDUCATION CENTER"
    },
    {
        "id": "10089",
        "college": "NORTHWESTERN MINDANAO STATE COLLEGE OF SCIENCE AND TECHNOLOGY"
    },
    {
        "id": "10090",
        "college": "FATHER SATURNINO URIOS UNIVERSITY"
    },
    {
        "id": "10091",
        "college": "VALENCIA COLLEGES, INC."
    },
    {
        "id": "10093",
        "college": "XAVIER UNIVERSITY (ATENEO DE CAGAYAN)"
    },
    {
        "id": "10094",
        "college": "NORTHEASTERN MINDANAO COLLEGES"
    },
    {
        "id": "10095",
        "college": "SURIGAO STATE COLLEGE OF TECHNOLOGY-DEL CARMEN"
    },
    {
        "id": "10098",
        "college": "STI EDUCATION SERVICES GROUP, INC."
    },
    {
        "id": "10101",
        "college": "AMA COMPUTER COLLEGE"
    },
    {
        "id": "10103",
        "college": "PHILIPPINE COUNTRYVILLE COLLEGE, INC."
    },
    {
        "id": "10104",
        "college": "ROMAN C. VILLALON MEMORIAL COLLEGES FOUNDATION, INC."
    },
    {
        "id": "10105",
        "college": "ORO BIBLE COLLEGE"
    },
    {
        "id": "10107",
        "college": "DR. SOLOMON U. MOLINA COLLEGE"
    },
    {
        "id": "10108",
        "college": "MINDANAO STATE UNIVERSITY-NAAWAN"
    },
    {
        "id": "10109",
        "college": "ADVENTIST TECHNOLOGICAL INSTITUTE"
    },
    {
        "id": "10110",
        "college": "SOUTHERN MARAMAG COLLEGES"
    },
    {
        "id": "10111",
        "college": "TAGOLOAN COMMUNITY COLLEGE"
    },
    {
        "id": "10112",
        "college": "INITAO COLLEGE"
    },
    {
        "id": "10113",
        "college": "OPOL COMMUNITY COLLEGE"
    },
    {
        "id": "10114",
        "college": "NORTHERN BUKIDNON STATE COLLEGE"
    },
    {
        "id": "10115",
        "college": "ACLC COLLEGE OF BUKIDNON"
    },
    {
        "id": "10116",
        "college": "DON CARLOS POLYTECHNIC COLLEGE"
    },
    {
        "id": "10117",
        "college": "IBA COLLEGE OF MINDANAO, INC."
    },
    {
        "id": "10118",
        "college": "MISAMIS ORIENTAL INSTITUTE OF SCIENCE AND TECHNOLOGY"
    },
    {
        "id": "10119",
        "college": "ST. MARY'S MATERNITY AND CHILDREN'S HOSPITAL SCHOOL"
    },
    {
        "id": "10120",
        "college": "THE NEW EL SALVADOR COLLEGES"
    },
    {
        "id": "10122",
        "college": "OUR LADY OF TRIUMPH INSTITUTE OF TECHNOLOGY"
    },
    {
        "id": "10123",
        "college": "VINEYARD INTERNATIONAL POLYTECHNIC COLLEGE"
    },
    {
        "id": "10124",
        "college": "NORTHWESTERN MINDANAO INSTITUTE OF TECHNOLOGY"
    },
    {
        "id": "10125",
        "college": "PANGANTUCAN BUKIDNON COMMUNITY COLLEGE"
    },
    {
        "id": "10126",
        "college": "CITY COLLEGE OF EL SALVADOR"
    },
    {
        "id": "10127",
        "college": "COMMUNITY COLLEGE OF GINGOOG CITY"
    },
    {
        "id": "10128",
        "college": "MAGSAYSAY COLLEGE"
    },
    {
        "id": "10129",
        "college": "SALAY COMMUNITY COLLEGE"
    },
    {
        "id": "10133",
        "college": "TUBOD COLLEGE"
    },
    {
        "id": "10134",
        "college": "BUKIDNON STATE UNIVERSITY-CABANGLASAN ESC"
    },
    {
        "id": "10135",
        "college": "BUKIDNON STATE UNIVERSITY-DAMULOG ESC"
    },
    {
        "id": "10136",
        "college": "BUKIDNON STATE UNIVERSITY-KITAOTAO ESC"
    },
    {
        "id": "10137",
        "college": "BUKIDNON STATE UNIVERSITY-QUEZON ESC"
    },
    {
        "id": "10138",
        "college": "BUKIDNON STATE UNIVERSITY-SAN FERNANDO ESC"
    },
    {
        "id": "11001",
        "college": "AGRO-INDUSTRIAL FOUNDATION COLLEGE OF THE PHILIPPINES-DAVAO"
    },
    {
        "id": "11002",
        "college": "AMA COMPUTER COLLEGE-DAVAO"
    },
    {
        "id": "11003",
        "college": "ANDRES SORIANO COLLEGES OF BISLIG"
    },
    {
        "id": "11004",
        "college": "ARRIESGADO COLLEGE FOUNDATION"
    },
    {
        "id": "11006",
        "college": "ASSUMPTION COLLEGE OF NABUNTURAN"
    },
    {
        "id": "11007",
        "college": "ATENEO DE DAVAO UNIVERSITY"
    },
    {
        "id": "11008",
        "college": "BROKENSHIRE COLLEGE"
    },
    {
        "id": "11012",
        "college": "COR JESU COLLEGE"
    },
    {
        "id": "11014",
        "college": "DAVAO CENTRAL COLLEGE"
    },
    {
        "id": "11015",
        "college": "DAVAO DEL NORTE STATE COLLEGE"
    },
    {
        "id": "11016",
        "college": "DAVAO DOCTORS COLLEGE"
    },
    {
        "id": "11018",
        "college": "DAVAO MEDICAL SCHOOL FOUNDATION"
    },
    {
        "id": "11019",
        "college": "DMMA COLLEGE OF SOUTHERN PHILIPPINES"
    },
    {
        "id": 11021,
        "college": "DAVAO ORIENTAL STATE COLLEGE OF SCIENCE AND TECHNOLOGY"
    },
    {
        "id": "11021a",
        "college": "DAVAO ORIENTAL STATE COLLEGE OF SCIENCE AND TECHNOLOGY-CATEEL EXTENSION CAMPUS"
    },
    {
        "id": "11021b",
        "college": "DAVAO ORIENTAL STATE COLLEGE OF SCIENCE AND TECHNOLOGY-SAN ISIDRO CAMPUS"
    },
    {
        "id": "11021c",
        "college": "DAVAO ORIENTAL STATE COLLEGE OF SCIENCE AND TECHNOLOGY-BANAYBANAY CAMPUS"
    },
    {
        "id": "11022",
        "college": "ST. ALEXIUS COLLEGE"
    },
    {
        "id": "11024",
        "college": "EDENTON MISSION COLLEGE"
    },
    {
        "id": "11026",
        "college": "EVELYN E. FABIE COLLEGE"
    },
    {
        "id": "11029",
        "college": "GENSANTOS FOUNDATION COLLEGE"
    },
    {
        "id": "11030",
        "college": "GENERAL BAPTIST BIBLE COLLEGE"
    },
    {
        "id": "11033",
        "college": "HOLY CROSS COLLEGE OF CALINAN"
    },
    {
        "id": "11034",
        "college": "ST. MARY'S COLLEGE OF BANSALAN"
    },
    {
        "id": "11035",
        "college": "HOLY CROSS OF DAVAO COLLEGE"
    },
    {
        "id": "11036",
        "college": "HOLY TRINITY COLLEGE OF GENERAL SANTOS CITY"
    },
    {
        "id": "11038",
        "college": "KING'S COLLEGE OF MARBEL"
    },
    {
        "id": "11039",
        "college": "LICEO DE DAVAO"
    },
    {
        "college": "MATI POLYTECHNIC COLLEGE"
    },
    {
        "id": "11042",
        "college": "MATS COLLEGE OF TECHNOLOGY"
    },
    {
        "id": "11044",
        "college": "MINDANAO MEDICAL FOUNDATION COLLEGE"
    },
    {
        "id": "11045",
        "college": "MINDANAO POLYTECHNIC COLLEGE"
    },
    {
        "id": "11048",
        "college": "MINDANAO STATE UNIVERSITY-GENERAL SANTOS"
    },
    {
        "id": "11049",
        "college": "NORTH DAVAO COLLEGE-TAGUM FOUNDATION"
    },
    {
        "id": "11050",
        "college": "NORTH DAVAO COLLEGES-PANABO"
    },
    {
        "id": "11051",
        "college": "NOTRE DAME OF DADIANGAS UNIVERSITY"
    },
    {
        "id": "11052",
        "college": "NOTRE DAME OF MARBEL UNIVERSITY"
    },
    {
        "id": "11055",
        "college": "PHILIPPINE WOMEN'S COLLEGE OF DAVAO"
    },
    {
        "id": "11056",
        "college": "POLYTECHNIC COLLEGE OF DAVAO DEL SUR"
    },
    {
        "id": "11057",
        "college": "SCHOLA DE SAN JOSE"
    },
    {
        "id": "11058",
        "college": "QUEEN OF APOSTLES COLLEGE SEMINARY"
    },
    {
        "id": "11059",
        "college": "RAMON MAGSAYSAY MEMORIAL COLLEGES"
    },
    {
        "id": "11063",
        "college": "SAINT FRANCIS XAVIER COLLEGE SEMINARY"
    },
    {
        "id": "11064",
        "college": "ST. MARY'S COLLEGE OF TAGUM"
    },
    {
        "id": "11065",
        "college": "SAINT MICHAEL COLLEGE-CANTILAN"
    },
    {
        "id": "11066",
        "college": "SAINT PETER'S COLLEGE OF TORIL"
    },
    {
        "id": "11067",
        "college": "SAINT THERESA COLLEGE OF TANDAG"
    },
    {
        "id": "11068",
        "college": "SAINT VINCENT DE PAUL DIOCESAN COLLEGE"
    },
    {
        "id": "11070",
        "college": "SAN PEDRO COLLEGE"
    },
    {
        "id": "11071",
        "college": "SURIGAO DEL SUR STATE UNIVERSITY-CAGWAIT"
    },
    {
        "id": "11072",
        "college": "SURIGAO DEL SUR STATE UNIVERSITY-LIANGA"
    },
    {
        "id": "11073",
        "college": "SURIGAO DEL SUR STATE UNIVERSITY-TAGBINA"
    },
    {
        "id": "11074",
        "college": "SURIGAO DEL SUR STATE UNIVERSITY-SAN MIGUEL"
    },
    {
        "id": "11075",
        "college": "SERAPION C. BASALO MEMORIAL COLLEGES"
    },
    {
        "id": "11076",
        "college": "SOUTHEASTERN COLLEGE OF PADADA"
    },
    {
        "id": "11077",
        "college": "SOUTHERN PHILIPPINES AGRICULTURE, BUSINESS, MARINE AND AQUATIC SCHOOL OF TECHNOLOGY"
    },
    {
        "id": "11078",
        "college": "SOUTH PHILIPPINE ADVENTIST COLLEGE"
    },
    {
        "id": "11079",
        "college": "SOUTHERN TECHNOLOGICAL INSTITUTE OF THE PHILIPPINES"
    },
    {
        "id": "11081",
        "college": "SANTA CRUZ MISSION SCHOOL"
    },
    {
        "id": "11082",
        "college": "SURIGAO SUR COLLEGES"
    },
    {
        "id": "11083",
        "college": "SURIGAO DEL SUR STATE UNIVERSITY-CANTILAN"
    },
    {
        "id": "11084",
        "college": "SURIGAO DEL SUR STATE UNIVERSITY-MAIN"
    },
    {
        "id": "11085",
        "college": "TECARRO COLLEGE FOUNDATION"
    },
    {
        "id": "11088",
        "college": "UM BANSALAN COLLEGE"
    },
    {
        "id": "11089",
        "college": "UM DIGOS COLLEGE"
    },
    {
        "id": "11091",
        "college": "UM PANABO COLLEGE"
    },
    {
        "id": "11092",
        "college": "UM TAGUM COLLEGE"
    },
    {
        "id": "11093",
        "college": "UNIVERSITY OF MINDANAO"
    },
    {
        "id": "11094",
        "college": "UNIVERSITY OF SOUTHEASTERN PHILIPPINES-MAIN"
    },
    {
        "id": "11095",
        "college": "UNIVERSITY OF THE IMMACULATE CONCEPTION"
    },
    {
        "id": "11096",
        "college": "UNIVERSITY OF SOUTHEASTERN PHILIPPINES-COLLEGE OF AGRICULTURE-TAGUM MABINI"
    },
    {
        "id": "11098",
        "college": "DAVAO DEL SUR STATE COLLEGE"
    },
    {
        "id": "11099",
        "college": "UNIVERSITY OF SOUTHEASTERN PHILIPPINES-MINTAL"
    },
    {
        "id": "11099a",
        "college": "UNIVERSITY OF SOUTHEASTERN PHILIPPINES-BISLIG CAMPUS"
    },
    {
        "id": "11100",
        "college": "JOJI ILAGAN CAREER CENTER FOUNDATION"
    },
    {
        "id": "11101",
        "college": "ST. FRANCIS XAVIER REGIONAL MAJOR SEMINARY OF MINDANAO"
    },
    {
        "id": "11106",
        "college": "SULTAN KUDARAT STATE UNIVERSITY-SUNAS"
    },
    {
        "id": "11107",
        "college": "UNIVERSITY OF THE PHILIPPINES-MINDANAO"
    },
    {
        "id": "11112",
        "college": "STI COLLEGE-GEN. SANTOS"
    },
    {
        "id": "11113",
        "college": "GREEN VALLEY COLLEGE FOUNDATION"
    },
    {
        "id": "11114",
        "college": "ASSUMPTION COLLEGE OF DAVAO"
    },
    {
        "id": "11115",
        "college": "INTERFACE COMPUTER COLLEGE"
    },
    {
        "id": "11116",
        "college": "MARBEL SCHOOL OF SCIENCE AND TECHNOLOGY"
    },
    {
        "id": "11119",
        "college": "AMA COMPUTER COLLEGE-GENERAL SANTOS CITY"
    },
    {
        "id": "11120",
        "college": "UM PE\u00d1APLATA COLLEGE"
    },
    {
        "id": "11122",
        "college": "ACES TAGUM COLLEGE"
    },
    {
        "id": "11123",
        "college": "ST. JOHN PAUL II COLLEGE OF DAVAO"
    },
    {
        "id": "11124",
        "college": "PHILIPPINE COLLEGE OF TECHNOLOGY"
    },
    {
        "id": "11125",
        "college": "MINDANAO KOKUSAI DAIGAKU"
    },
    {
        "id": "11126",
        "college": "HOLY CHILD COLLEGE OF DAVAO"
    },
    {
        "id": "11128",
        "college": "MATI DOCTORS COLLEGE"
    },
    {
        "id": "11129",
        "college": "SOUTHERN PHILIPPINES BAPTIST THEOLOGICAL SEMINARY"
    },
    {
        "id": "11130",
        "college": "STI EDUCATION SERVICES GROUP-DAVAO"
    },
    {
        "id": "11131",
        "college": "JOSE MARIA COLLEGE"
    },
    {
        "id": "11136",
        "college": "CHRISTIAN COLLEGES OF SOUTHEAST ASIA"
    },
    {
        "id": "11137",
        "college": "DAVAO WINCHESTER COLLEGES"
    },
    {
        "id": "11138",
        "college": "LEGACY COLLEGE OF COMPOSTELA"
    },
    {
        "id": "11140",
        "college": "ST. MARY'S COLLEGE BAGANGA"
    },
    {
        "id": "11142",
        "college": "KAPALONG COLLEGE OF AGRICULTURE, SCIENCES AND TECHNOLOGY"
    },
    {
        "id": "11144",
        "college": "HOLY CROSS COLLEGE OF SASA"
    },
    {
        "id": "11146",
        "college": "LAAK INSTITUTE FOUNDATION"
    },
    {
        "id": "11153",
        "college": "TAGUM DOCTORS COLLEGE"
    },
    {
        "id": "11154",
        "college": "GABRIEL TABORIN COLLEGE OF DAVAO FOUNDATION"
    },
    {
        "id": "11155",
        "college": "ACES POLYTECHNIC COLLEGE"
    },
    {
        "id": "11156",
        "college": "GOVERNOR GENEROSO COLLEGE OF ARTS, SCIENCE AND TECHNOLOGY"
    },
    {
        "id": "11158",
        "college": "DAVAO VISION COLLEGES"
    },
    {
        "id": "11160",
        "college": "ST. THOMAS MORE SCHOOL OF LAW AND BUSINESS"
    },
    {
        "id": "11161",
        "college": "MONKAYO COLLEGE OF ARTS, SCIENCES AND TECHNOLOGY"
    },
    {
        "id": "11162",
        "college": "ACQ COLLEGE OF MINISTRIES"
    },
    {
        "id": "11164",
        "college": "KOINONIA THEOLOGICAL SEMINARY FOUNDATION"
    },
    {
        "id": "11165",
        "college": "EVANGELICAL MISSION COLLEGE"
    },
    {
        "id": "11167",
        "college": "SAMSON POLYTECHNIC COLLEGE OF DAVAO"
    },
    {
        "id": "11168",
        "college": "MT. APO SCIENCE FOUNDATION COLLEGE"
    },
    {
        "id": "11169",
        "college": "KOLEHIYO NG PANTUKAN"
    },
    {
        "id": "11170",
        "college": "NORTHLINK TECHNOLOGICAL COLLEGE"
    },
    {
        "id": "11171",
        "college": "ACLC COLLEGE OF TAGUM CITY"
    },
    {
        "id": "11172",
        "college": "TAGUM CITY COLLEGE OF SCIENCE AND TECHNOLOGY FOUNDATION"
    },
    {
        "id": "11173",
        "college": "COMPOSTELA VALLEY STATE COLLEGE"
    },
    {
        "id": "11174",
        "college": "INSTITUTE OF INTERNATIONAL CULINARY AND HOSPITALITY ENTREPRENEURSHIP INC."
    },
    {
        "id": "11175",
        "college": "ASIAN INTERNATIONAL SCHOOL OF AERONAUTICS AND TECHNOLOGY"
    },
    {
        "id": "11176",
        "college": "COMPOSTELA VALLEY STATE COLLEGE-MARAGUSAN BRANCH"
    },
    {
        "id": "11177",
        "college": "COMPOSTELA VALLEY STATE COLLEGE-MONTEVISTA BRANCH"
    },
    {
        "id": "11178",
        "college": "COMPOSTELA VALLEY STATE COLLEGE-NEW BATAAN BRANCH"
    },
    {
        "id": "11179",
        "college": "JOJI\u00a0ILAGAN\u00a0INTERNATIONAL MANAGEMENT\u00a0SCHOOL"
    },
    {
        "id": "11180",
        "college": "MALAYAN COLLEGES MINDANAO (A MAPUA SCHOOL)"
    },
    {
        "id": "11181",
        "college": "CARD-MRI DEVELOPMENT INSTITUTE"
    },
    {
        "id": "11182",
        "college": "STO. TOMAS COLLEGE OF AGRICULTURE, SCIENCES AND TECHNOLOGY"
    },
    {
        "id": "12002",
        "college": "CENTRAL MINDANAO COLLEGES"
    },
    {
        "id": "12003",
        "college": "NORTH CENTRAL MINDANAO COLLEGE"
    },
    {
        "id": "12005",
        "college": "REGENCY POLYTECHNIC COLLEGE"
    },
    {
        "id": "12006",
        "college": "COTABATO CITY STATE POLYTECHNIC COLLEGE"
    },
    {
        "id": "12008",
        "college": "COTABATO FOUNDATION COLLEGE OF SCIENCE AND TECHNOLOGY"
    },
    {
        "id": "12008a",
        "college": "COTABATO FOUNDATION COLLEGE OF SCIENCE AND TECHNOLOGY-ANTIPAS CAMPUS"
    },
    {
        "id": "12008b",
        "college": "COTABATO FOUNDATION COLLEGE OF SCIENCE AND TECHNOLOGY-DATU MONTAWAL CAMPUS"
    },
    {
        "id": "12008c",
        "college": "COTABATO FOUNDATION COLLEGE OF SCIENCE AND TECHNOLOGY-KATIPUNAN CAMPUS"
    },
    {
        "id": "12008d",
        "college": "COTABATO FOUNDATION COLLEGE OF SCIENCE AND TECHNOLOGY-PIKIT CAMPUS"
    },
    {
        "id": "12010",
        "college": "COTABATO MEDICAL FOUNDATION COLLEGE"
    },
    {
        "id": "12011",
        "college": "DE LA VIDA COLLEGE, INC."
    },
    {
        "id": "12012",
        "college": "DR. DOMINGO B. TAMONDONG MEMORIAL HOSPITAL AND COLLEGE FOUNDATION"
    },
    {
        "id": "12013",
        "college": "DR. P. OCAMPO COLLEGES, INC."
    },
    {
        "id": "12016",
        "college": "HEADSTART COLLEGE OF COTABATO, INC."
    },
    {
        "id": "12018",
        "college": "ILIGAN CAPITOL COLLEGE"
    },
    {
        "id": "12019",
        "college": "ICTI POLYTECHNIC COLLEGE"
    },
    {
        "id": "12020",
        "college": "ILIGAN MEDICAL CENTER COLLEGE"
    },
    {
        "id": "12021",
        "college": "JAMIATU MARAWI AL-ISLAMIA FOUNDATION"
    },
    {
        "id": "12022",
        "college": "JAMIATU MUSLIM MINDANAO"
    },
    {
        "id": "12023",
        "college": "JAMIATUL PHILIPPINE AL-ISLAMIA"
    },
    {
        "id": "12025",
        "college": "KING'S COLLEGE OF ISULAN"
    },
    {
        "id": "12028",
        "college": "MINDANAO STATE UNIVERSITY-LANAO DEL NORTE AGRICULTURAL COLLEGE"
    },
    {
        "id": "12030",
        "college": "MINDANAO STATE UNIVERSITY-LANAO NATIONAL COLLEGE OF ARTS AND TRADES"
    },
    {
        "id": "12031",
        "college": "LEBAK FAMILY DOCTORS' SCHOOL OF MIDWIFERY"
    },
    {
        "id": "12033",
        "college": "MINDANAO STATE UNIVERSITY-MAIGO SCHOOL OF ARTS AND TRADES"
    },
    {
        "id": "12034",
        "college": "MAPANDI MEMORIAL COLLEGE"
    },
    {
        "id": "12035",
        "college": "MARAWI CAPITOL COLLEGE FOUNDATION"
    },
    {
        "id": "12037",
        "college": "MINDANAO CAPITOL COLLEGES, INC."
    },
    {
        "id": "12039",
        "college": "ADVENTIST MEDICAL CENTER COLLEGE"
    },
    {
        "id": "12040",
        "college": "MINDANAO STATE UNIVERSITY-MAIN CAMPUS MARAWI CITY"
    },
    {
        "id": "12042",
        "college": "MINDANAO STATE UNIVERSITY - ILIGAN INSTITUTE OF TECHNOLOGY"
    },
    {
        "id": "12044",
        "college": "UNIVERSITY OF SOUTHERN MINDANAO-KIDAPAWAN CITY CAMPUS"
    },
    {
        "id": "12045",
        "college": "COLEGIO DE KIDAPAWAN"
    },
    {
        "id": "12047",
        "college": "NOTRE DAME CENTER FOR CATECHESIS, INC."
    },
    {
        "id": "12048",
        "college": "NOTRE DAME HOSPITAL AND SIENA COLLEGE OF COTABATO, INC.(FORMERLY: NOTRE DAME HOSPITAL AND SCHOOL OF MIDWIFERY)"
    },
    {
        "id": "12049",
        "college": "NOTRE DAME OF KIDAPAWAN COLLEGE"
    },
    {
        "id": "12050",
        "college": "NOTRE DAME OF MIDSAYAP COLLEGE"
    },
    {
        "id": "12051",
        "college": "NOTRE DAME OF SALAMAN COLLEGE"
    },
    {
        "id": "12052",
        "college": "NOTRE DAME OF TACURONG COLLEGE"
    },
    {
        "id": "12053",
        "college": "NOTRE DAME UNIVERSITY"
    },
    {
        "id": "12055",
        "college": "PACASUM COLLEGE"
    },
    {
        "id": "12058",
        "college": "QUEZON COLLEGES OF SOUTHERN PHILIPPINES"
    },
    {
        "id": "12059",
        "college": "ST. BENEDICT COLLEGE OF COTABATO"
    },
    {
        "id": "12060",
        "college": "ST. LUKE'S INSTITUTE"
    },
    {
        "id": "12061",
        "college": "ST. MICHAEL'S COLLEGE"
    },
    {
        "id": "12062",
        "college": "ST. PETER'S COLLEGE"
    },
    {
        "id": "12063",
        "college": "SANTA MONICA INSTITUTE OF TECHNOLOGY"
    },
    {
        "id": "12064",
        "college": "SENATOR NINOY AQUINO COLLEGE FOUNDATION"
    },
    {
        "id": "12065",
        "college": "SHARIFF KABUNSUAN COLLEGE"
    },
    {
        "id": "12066",
        "college": "SOUTHERN BAPTIST COLLEGE"
    },
    {
        "id": "12067",
        "college": "SOUTHERN CHRISTIAN COLLEGE"
    },
    {
        "id": "12068",
        "college": "SOUTHERN MINDANAO INSTITUTE OF TECHNOLOGY"
    },
    {
        "id": "12069",
        "college": "SOUTHERN PHILIPPINES METHODIST COLLEGE"
    },
    {
        "id": "12072",
        "college": "SULTAN KUDARAT EDUCATIONAL INSTITUTION"
    },
    {
        "id": "12074",
        "college": "SULTAN KUDARAT STATE UNIVERSITY"
    },
    {
        "id": "12074a",
        "college": "SULTAN KUDARAT STATE UNIVERSITY-ISULAN"
    },
    {
        "id": "12074b",
        "college": "SULTAN KUDARAT STATE UNIVERSITY-LUTAYAN"
    },
    {
        "id": "12074c",
        "college": "SULTAN KUDARAT STATE UNIVERSITY-KALAMANSIG"
    },
    {
        "id": "12074d",
        "college": "SULTAN KUDARAT STATE UNIVERSITY-BAGUMBAYAN"
    },
    {
        "id": "12074e",
        "college": "SULTAN KUDARAT STATE UNIVERSITY-GLAN"
    },
    {
        "id": "12074f",
        "college": "SULTAN KUDARAT STATE UNIVERSITY-PALIMBANG"
    },
    {
        "id": "12074g",
        "college": "SULTAN KUDARAT STATE UNIVERSITY-TACURONG"
    },
    {
        "id": "12074i",
        "college": "SULTAN KUDARAT STATE UNIVERSITY-SNA"
    },
    {
        "id": "12078",
        "college": "UNIVERSITY OF SOUTHERN MINDANAO-MAIN"
    },
    {
        "id": "12086",
        "college": "NORTH VALLEY COLLEGE FOUNDATION"
    },
    {
        "id": "12087",
        "college": "MINDANAO ISLAMIC COMPUTER COLLEGE"
    },
    {
        "id": "12089",
        "college": "STI COLLEGE-COTABATO"
    },
    {
        "id": "12090",
        "college": "LYCEUM OF ILIGAN FOUNDATION"
    },
    {
        "id": "12093",
        "college": "CENTRAL MINDANAO COMPUTER SCHOOL"
    },
    {
        "id": "12094",
        "college": "CHRIST THE KING COLLEGE DE MARANDING"
    },
    {
        "id": "12095",
        "college": "DATU MALA MUSLIM MINDANAO ISLAMIC COLLEGE FOUNDATION"
    },
    {
        "id": "12096",
        "college": "LANAO SCHOOL OF SCIENCE AND TECHNOLOGY, INC."
    },
    {
        "id": "12097",
        "college": "ANTONIO R. PACHECO COLLEGE, INC."
    },
    {
        "id": "12098",
        "college": "AMA COMPUTER COLLEGE-COTABATO CITY"
    },
    {
        "id": "12099",
        "college": "BUBONG MARZOK MEMORIAL FOUNDATION COLLEGE"
    },
    {
        "id": "12100",
        "college": "MASTERS TECHNOLOGICAL INSTITUTE OF MINDANAO"
    },
    {
        "id": "12101",
        "college": "PICARDAL INSTITUTE OF SCIENCE AND TECHNOLOGY"
    },
    {
        "id": "12102",
        "college": "SENATOR NINOY AQUINO COLLEGE FOUNDATION-MARAWI"
    },
    {
        "id": "12104",
        "college": "ADVENTIST COLLEGE OF TECHNOLOGY"
    },
    {
        "id": "12105",
        "college": "GOLDENSTATE COLLEGE"
    },
    {
        "id": "12107",
        "college": "KUTAWATO DARUSSALAM COLLEGE, INC"
    },
    {
        "id": "12108",
        "college": "GENERAL SANTOS DOCTORS' MEDICAL SCHOOL FOUNDATION"
    },
    {
        "id": "12109",
        "college": "READ DATA ACCESS COMPUTER COLLEGE"
    },
    {
        "id": "12110",
        "college": "NOTRE DAME-SIENA COLLEGE OF POLOMOLOK"
    },
    {
        "id": "12111",
        "college": "NOTRE DAME-RVM COLLEGE OF COTABATO"
    },
    {
        "id": "12112",
        "college": "BROKENSHIRE COLLEGE SOCSKSARGEN"
    },
    {
        "id": "12113",
        "college": "ACLC COLLEGE-GERENERAL SANTOS CITY"
    },
    {
        "id": "12114",
        "college": "HOLY CHILD CENTRAL COLLEGES (HCCC), INC. (FORMERLY HOLY CHILD COLLEGE OF INFORMATION TECHNOLOGY, INC.)"
    },
    {
        "id": "12115",
        "college": "SOUTH EAST ASIAN INSTITUTE OF TECHNOLOGY"
    },
    {
        "id": "12116",
        "college": "VMC ASIAN COLLEGE FOUNDATION"
    },
    {
        "id": "12117",
        "college": "ASIAN COLLEGES AND TECHNOLOGICAL INSTITUTE"
    },
    {
        "id": "12119",
        "college": "STRATFORD INTERNATIONAL SCHOOL"
    },
    {
        "id": "12120",
        "college": "ACLC COLLEGE OF MARBEL"
    },
    {
        "id": "12121",
        "college": "KORBEL FOUNDATION COLLEGE"
    },
    {
        "id": "12122",
        "college": "STI COLLEGE OF KORONADAL CITY"
    },
    {
        "id": "12123",
        "college": "MICROSPAN SOFTWARE TECHNOLOGY"
    },
    {
        "id": "12124",
        "college": "I-LINK COLLEGE OF SCIENCE AND TECHNOLOGY"
    },
    {
        "id": "12125",
        "college": "COLAND SYSTEMS TECHNOLOGY, INC."
    },
    {
        "id": "12126",
        "college": "GOLDENSTATE COLLEGE OF KORONADAL CITY"
    },
    {
        "id": "12127",
        "college": "MARVELOUS COLLEGE OF TECHNOLOGY"
    },
    {
        "id": "12128",
        "college": "INTERNATIONAL CRUISE SHIP COLLEGE"
    },
    {
        "id": "12129",
        "college": "STI COLLEGE - KORONADAL CITY - TACURONG CITY BRANCH"
    },
    {
        "id": "12130",
        "college": "B.E.S.T. COLLEGE OF POLOMOLOK"
    },
    {
        "id": "12131",
        "college": "RAMON MAGSAYSAY MEMORIAL COLLEGE - MARBEL"
    },
    {
        "id": "12132",
        "college": "GENERAL SANTOS ACADEMY"
    },
    {
        "id": "12133",
        "college": "MARBEL INSTITUTE OF TECHNICAL COLLEGE"
    },
    {
        "id": "12136",
        "college": "JOJI ILAGAN INTERNATIONAL SCHOOL OF HOTEL & TOURISM MANAGEMENT"
    },
    {
        "id": "12137",
        "college": "NORTH POINT COLLEGE OF ARTS AND TECHNOLOGY"
    },
    {
        "id": "12138",
        "college": "MMG COLLEGE OF GENERAL SANTOS CITY"
    },
    {
        "id": "12139",
        "college": "VILLAMOR COLLEGE OF BUSINESS AND ARTS"
    },
    {
        "id": "12140",
        "college": "CRONASIA FOUNDATION COLLEGE"
    },
    {
        "id": "12141",
        "college": "GREEN VALLEY COLLEGE FOUNDATION - ISULAN CAMPUS"
    },
    {
        "id": "12142",
        "college": "KIDAPAWAN DOCTORS COLLEGE"
    },
    {
        "id": "12143",
        "college": "KULAMAN ACADEMY"
    },
    {
        "id": "12144",
        "college": "GENSAN COLLEGE OF TECHNOLOGY"
    },
    {
        "id": "12145",
        "college": "PRIMASIA FOUNDATION COLLEGE"
    },
    {
        "id": "12146",
        "college": "SOUTHPOINT COLLEGE OF ARTS AND TECHNOLOGY"
    },
    {
        "id": "12147",
        "college": "MAKILALA INSTITUTE OF SCIENCE AND TECHNOLOGY"
    },
    {
        "id": "12148",
        "college": "WEST CELEBES COLLEGE OF TECHNOLOGY"
    },
    {
        "id": "12149",
        "college": "SOUTH CENTRAL MINDANAO COLLEGE OF SCIENCE AND TECHNOLOGY, INC. (FORMERLY: SAINT ALBERT POLYTECHNIC COLLEGE)"
    },
    {
        "id": "12150",
        "college": "FILIPINO CANADIAN COMMUNITY COLLEGE FOUNDATION"
    },
    {
        "id": "12151",
        "college": "NEW ERA UNIVERSITY-GENERAL SANTOS CITY"
    },
    {
        "id": "12152",
        "college": "ACADEMIA DE TECHNOLOGIA IN MINDANAO"
    },
    {
        "id": "12153",
        "college": "GLAN INSTITUTE OF TECHNOLOGY"
    },
    {
        "id": "12155",
        "college": "SOUTHERN PHILIPPINE TECHNICAL COLLEGE OF KORONADAL, INC."
    },
    {
        "id": "12157",
        "college": "GOLDENSTATE COLLEGE OF KIAMBA, INC."
    },
    {
        "id": "12158",
        "college": "GOLDENSTATE COLLEGE OF MAASIM, INC."
    },
    {
        "id": "12159",
        "college": "GOLDENSTATE COLLEGE OF MALUNGON, INC."
    },
    {
        "id": "13001",
        "college": "ADAMSON UNIVERSITY"
    },
    {
        "id": "13002",
        "college": "AIR LINK INTERNATIONAL AVIATION COLLEGE"
    },
    {
        "id": "13005",
        "college": "ALLIANCE GRADUATE SCHOOL"
    },
    {
        "id": "13006",
        "college": "AMA COMPUTER COLLEGE-MAKATI"
    },
    {
        "id": "13007",
        "college": "AMA COMPUTER UNIVERSITY"
    },
    {
        "id": "13009",
        "college": "ARELLANO UNIVERSITY-MANILA"
    },
    {
        "id": "13010",
        "college": "ARELLANO UNIVERSITY-MALABON"
    },
    {
        "id": "13011",
        "college": "ARELLANO UNIVERSITY-PASAY"
    },
    {
        "id": "13012",
        "college": "ARELLANO UNIVERSITY-PASIG"
    },
    {
        "id": "13014",
        "college": "ASIA PACIFIC COLLEGE"
    },
    {
        "id": "13015",
        "college": "ASIAN INSTITUTE FOR DISTANCE EDUCATION"
    },
    {
        "id": "13016",
        "college": "ASIAN INSTITUTE OF JOURNALISM AND COMMUNICATION"
    },
    {
        "id": "13017",
        "college": "ASIAN INSTITUTE OF MANAGEMENT"
    },
    {
        "id": "13018",
        "college": "ASIAN INSTITUTE OF MARITIME STUDIES"
    },
    {
        "id": "13019",
        "college": "ASIAN SEMINARY OF CHRISTIAN MINISTRIES"
    },
    {
        "id": "13020",
        "college": "ASIAN SOCIAL INSTITUTE"
    },
    {
        "id": "13021",
        "college": "ASIAN THEOLOGICAL SEMINARY"
    },
    {
        "id": "13022",
        "college": "ASSUMPTION COLLEGE"
    },
    {
        "id": "13023",
        "college": "ATENEO DE MANILA UNIVERSITY-QUEZON CITY"
    },
    {
        "id": "13023a",
        "college": "ATENEO DE MANILA UNIVERSITY SCHOOL OF MEDICINE AND PUBLIC HEALTH"
    },
    {
        "id": "13024",
        "college": "ATENEO DE MANILA UNIVERSITY GRADUATE SCHOOL OF BUSINESS"
    },
    {
        "id": "13025",
        "college": "BERNARDO COLLEGE"
    },
    {
        "id": "13026",
        "college": "BIBLICAL SEMINARY OF THE PHILIPPINES"
    },
    {
        "id": "13027",
        "college": "CAP COLLEGE FOUNDATION"
    },
    {
        "id": "13028",
        "college": "UNIVERSITY OF ASIA AND THE PACIFIC"
    },
    {
        "id": "13029",
        "college": "CENTRAL COLLEGES OF THE PHILIPPINES"
    },
    {
        "id": "13031",
        "college": "CENTRO ESCOLAR UNIVERSITY-MANILA"
    },
    {
        "id": "13032",
        "college": "CHIANG KAI SHEK COLLEGE"
    },
    {
        "id": "13034",
        "college": "CHINESE GENERAL HOSPITAL COLLEGES"
    },
    {
        "id": "13035",
        "college": "SAINT ANTHONY MARY CLARET COLLEGE"
    },
    {
        "id": "13037",
        "college": "COLEGIO DE SAN JUAN DE LETRAN"
    },
    {
        "id": "13038",
        "college": "COLEGIO DE SAN LORENZO"
    },
    {
        "id": "13039",
        "college": "COLLEGE OF THE HOLY SPIRIT OF MANILA"
    },
    {
        "id": "13040",
        "college": "CONCORDIA COLLEGE"
    },
    {
        "id": "13046",
        "college": "DE LA SALLE UNIVERSITY-MANILA"
    },
    {
        "id": "13048",
        "college": "DE OCAMPO MEMORIAL COLLEGE"
    },
    {
        "id": "13049",
        "college": "DIVINE WORD MISSION SEMINARY"
    },
    {
        "id": "13050",
        "college": "DE LA SALLE-COLLEGE OF SAINT BENILDE"
    },
    {
        "id": "13051",
        "college": "DOMINICAN COLLEGE"
    },
    {
        "id": "13052",
        "college": "DON BOSCO TECHNICAL COLLEGE"
    },
    {
        "id": "13053",
        "college": "DR. CARLOS S. LANTING COLLEGE"
    },
    {
        "id": "13054",
        "college": "EMILIO AGUINALDO COLLEGE"
    },
    {
        "id": "13056",
        "college": "EULOGIO \"AMANG\" RODRIGUEZ INSTITUTE OF SCIENCE AND TECHNOLOGY"
    },
    {
        "id": "13056a",
        "college": "EULOGIO \"AMANG\" RODRIGUEZ INSTITUTE OF SCIENCE AND TECHNOLOGY-CAVITE"
    },
    {
        "id": "13058",
        "college": "THE FAMILY CLINIC"
    },
    {
        "id": "13061",
        "college": "FAR EASTERN UNIVERSITY"
    },
    {
        "id": "13063",
        "college": "FEATI UNIVERSITY"
    },
    {
        "id": "13064",
        "college": "FEBIAS COLLEGE OF BIBLE"
    },
    {
        "id": "13065",
        "college": "FEU-FERN COLLEGE"
    },
    {
        "id": "13066",
        "college": "FEU-DR. NICANOR REYES MEDICAL FOUNDATION"
    },
    {
        "id": "13069",
        "college": "GOVERNOR ANDRES PASCUAL COLLEGE"
    },
    {
        "id": "13070",
        "college": "GREENVILLE COLLEGE"
    },
    {
        "id": "13072",
        "college": "DE LA SALLE-ARANETA UNIVERSITY"
    },
    {
        "id": "13074",
        "college": "GUZMAN COLLEGE OF SCIENCE AND TECHNOLOGY"
    },
    {
        "id": "13075",
        "college": "HOLY ROSARY COLLEGE FOUNDATION"
    },
    {
        "id": "13077",
        "college": "INSTITUTE OF COMMUNITY AND FAMILY HEALTH"
    },
    {
        "id": "13078",
        "college": "INSTITUTE OF FORMATION AND RELIGIOUS STUDIES"
    },
    {
        "id": "13079",
        "college": "INTERFACE COMPUTER COLLEGE-MANILA"
    },
    {
        "id": "13081",
        "college": "INTERNATIONAL BAPTIST COLLEGE"
    },
    {
        "id": "13082",
        "college": "INTERNATIONAL GRADUATE SCHOOL OF LEADERSHIP"
    },
    {
        "id": "13084",
        "college": "JOSE RIZAL UNIVERSITY"
    },
    {
        "id": "13085",
        "college": "UNIVERSITY OF CALOOCAN CITY"
    },
    {
        "id": "13086",
        "college": "LA CONSOLACION COLLEGE-MANILA"
    },
    {
        "id": "13087",
        "college": "LA CONSOLACION COLLEGE-CALOOCAN"
    },
    {
        "id": "13088",
        "college": "LACSON COLLEGE"
    },
    {
        "id": "13089",
        "college": "CENTRO ESCOLAR LAS PI\u00d1AS, INC."
    },
    {
        "id": "13091",
        "college": "REGIS MARIE COLLEGE"
    },
    {
        "id": "13092",
        "college": "LYCEUM OF THE PHILIPPINES UNIVERSITY"
    },
    {
        "id": "13093",
        "college": "CITY OF MALABON UNIVERSITY"
    },
    {
        "id": "13094",
        "college": "MANILA CENTRAL UNIVERSITY"
    },
    {
        "id": "13095",
        "college": "MANILA TYTANA COLLEGES"
    },
    {
        "id": "13096",
        "college": "MANILA LAW COLLEGE"
    },
    {
        "id": "13097",
        "college": "MANILA ADVENTIST COLLEGE"
    },
    {
        "id": "13098",
        "college": "MANILA THEOLOGICAL COLLEGE"
    },
    {
        "id": "13099",
        "college": "MANUEL L. QUEZON UNIVERSITY"
    },
    {
        "id": "13100",
        "college": "MAPUA UNIVERSITY-MANILA"
    },
    {
        "id": "13100a",
        "college": "MAPUA UNIVERSITY-MAKATI"
    },
    {
        "id": "13101",
        "college": "MARIKINA POLYTECHNIC COLLEGE"
    },
    {
        "id": "13102",
        "college": "MARTINEZ MEMORIAL COLLEGE"
    },
    {
        "id": "13103",
        "college": "MARY CHILES COLLEGE"
    },
    {
        "id": "13105",
        "college": "CICM MARYHILL SCHOOL OF THEOLOGY"
    },
    {
        "id": "13107",
        "college": "METRO BUSINESS COLLEGE-PASAY"
    },
    {
        "id": "13109",
        "college": "METRO MANILA COLLEGE"
    },
    {
        "id": "13110",
        "college": "METROPOLITAN MEDICAL CENTER COLLEGE OF ARTS, SCIENCE AND TECHNOLOGY"
    },
    {
        "id": "13111",
        "college": "MIRIAM COLLEGE"
    },
    {
        "id": "13112",
        "college": "MOTHER OF LIFE CENTER"
    },
    {
        "id": "13114",
        "college": "PAMANTASAN NG LUNGSOD NG MUNTINLUPA"
    },
    {
        "id": "13115",
        "college": "NAMEI POLYTECHNIC INSTITUTE"
    },
    {
        "id": "13116",
        "college": "NATIONAL COLLEGE OF BUSINESS AND ARTS-CUBAO"
    },
    {
        "id": "13117",
        "college": "NATIONAL COLLEGE OF BUSINESS AND ARTS-FAIRVIEW"
    },
    {
        "id": "13120",
        "college": "THE NATIONAL TEACHERS COLLEGE"
    },
    {
        "id": "13121",
        "college": "NATIONAL UNIVERSITY"
    },
    {
        "id": "13122",
        "college": "NAVOTAS POLYTECHNIC COLLEGE"
    },
    {
        "id": "13123",
        "college": "NEW ERA UNIVERSITY"
    },
    {
        "id": "13124",
        "college": "OLIVAREZ COLLEGE"
    },
    {
        "id": "13125",
        "college": "OUR LADY OF FATIMA UNIVERSITY-VALENZUELA"
    },
    {
        "id": "13126",
        "college": "OUR LADY OF LOURDES COLLEGE"
    },
    {
        "id": "13127",
        "college": "OUR LADY OF THE ANGELS SEMINARY"
    },
    {
        "id": "13129",
        "college": "PACE GRADUATE SCHOOL OF CHRISTIAN EDUCATION"
    },
    {
        "id": "13130",
        "college": "PAMANTASAN NG LUNGSOD NG MAYNILA"
    },
    {
        "id": "13131",
        "college": "CITY UNIVERSITY OF PASAY"
    },
    {
        "id": "13132",
        "college": "UNIVERSITY OF MAKATI"
    },
    {
        "id": "13133",
        "college": "PASIG CATHOLIC COLLEGE"
    },
    {
        "id": "13134",
        "college": "PATTS COLLEGE OF AERONAUTICS"
    },
    {
        "id": "13135",
        "college": "PERPETUAL HELP COLLEGE OF MANILA"
    },
    {
        "id": "13136",
        "college": "UNIVERSITY OF PERPETUAL HELP SYSTEM DALTA"
    },
    {
        "id": "13137",
        "college": "PHILIPPINE DOMINICAN CENTER OF INSTITUTIONAL STUDIES"
    },
    {
        "id": "13138",
        "college": "PHILIPPINE CHRISTIAN UNIVERSITY"
    },
    {
        "id": "13139",
        "college": "PHILIPPINE COLLEGE OF CRIMINOLOGY"
    },
    {
        "id": "13140",
        "college": "PHILIPPINE COLLEGE OF HEALTH SCIENCES"
    },
    {
        "id": "13141",
        "college": "ST. LOUIS COLLEGE-VALENZUELA"
    },
    {
        "id": "13142",
        "college": "PHILIPPINE LAW SCHOOL"
    },
    {
        "id": "13143",
        "college": "PHILIPPINE MERCHANT MARINE ACADEMY"
    },
    {
        "id": "13144",
        "college": "PHILIPPINE MERCHANT MARINE SCHOOL-MANILA"
    },
    {
        "id": "13145",
        "college": "PHILIPPINE MERCHANT MARINE SCHOOL-LAS PI\u00d1AS"
    },
    {
        "id": "13146",
        "college": "PHILIPPINE NORMAL UNIVERSITY-MAIN"
    },
    {
        "id": "13147",
        "college": "PHILIPPINE SCHOOL OF BUSINESS ADMINISTRATION-QUEZON CITY"
    },
    {
        "id": "13148",
        "college": "PHILIPPINE SCHOOL OF BUSINESS ADMINISTRATION-MANILA"
    },
    {
        "id": "13149",
        "college": "PHILIPPINE STATE COLLEGE OF AERONAUTICS-MAIN"
    },
    {
        "id": "13150",
        "college": "THE PHILIPPINE WOMEN'S UNIVERSITY-MANILA"
    },
    {
        "id": "13151",
        "college": "THE PHILIPPINE WOMEN'S UNIVERSITY-QUEZON CITY"
    },
    {
        "id": "13152",
        "college": "PHILSIN COLLEGE FOUNDATION"
    },
    {
        "id": "13153",
        "college": "PMI COLLEGES-MANILA"
    },
    {
        "id": "13154",
        "college": "PMI COLLEGES-QUEZON CITY"
    },
    {
        "id": "13155",
        "college": "POLYTECHNIC UNIVERSITY OF THE PHILIPPINES"
    },
    {
        "id": "13155a",
        "college": "POLYTECHNIC UNIVERSITY OF THE PHILIPPINES-OPEN UNIVERSITY"
    },
    {
        "id": "13155b",
        "college": "POLYTECHNIC UNIVERSITY OF THE PHILIPPINES-SAN PEDRO"
    },
    {
        "id": "13155e",
        "college": "POLYTECHNIC UNIVERSITY OF THE PHILIPPINES-RAGAY"
    },
    {
        "id": "13155f",
        "college": "POLYTECHNIC UNIVERSITY OF THE PHILIPPINES-STA. ROSA"
    },
    {
        "id": "13155g",
        "college": "POLYTECHNIC UNIVERSITY OF THE PHILIPPINES-PULILAN"
    },
    {
        "id": "13155h",
        "college": "POLYTECHNIC UNIVERSITY OF THE PHILIPPINES-STA. MARIA, BULACAN"
    },
    {
        "id": "13155i",
        "college": "POLYTECHNIC UNIVERSITY OF THE PHILIPPINES-SAN JUAN CAMPUS"
    },
    {
        "id": "13155j",
        "college": "POLYTECHNIC UNIVERSITY OF THE PHILIPPINES-CALAUAN"
    },
    {
        "id": "13155k",
        "college": "POLYTECHNIC UNIVERSITY OF THE PHILIPPINES-BI\u00d1AN"
    },
    {
        "id": "13155l",
        "college": "POLYTECHNIC UNIVERSITY OF THE PHILIPPINES-GENERAL LUNA, QUEZON"
    },
    {
        "id": "13155m",
        "college": "POLYTECHNIC UNIVERSITY OF THE PHILIPPINES-BANSUD CAMPUS"
    },
    {
        "id": "13155n",
        "college": "POLYTECHNIC UNIVERSITY OF THE PHILIPPINES-CABIAO"
    },
    {
        "id": "13155o",
        "college": "POLYTECHNIC UNIVERSITY OF THE PHILIPPINES-SABLAYAN CAMPUS"
    },
    {
        "id": "13155p",
        "college": "POLYTECHNIC UNIVERSITY OF THE PHILIPPINES-PARA\u00d1AQUE CAMPUS"
    },
    {
        "id": "13155q",
        "college": "POLYTECHNIC UNIVERSITY OF THE PHILIPPINES-ALFONSO"
    },
    {
        "id": "13156",
        "college": "POLYTECHNIC UNIVERSITY OF THE PHILIPPINES-TAGUIG"
    },
    {
        "id": "13157",
        "college": "WORLD CITI COLLEGES-QUEZON CITY"
    },
    {
        "id": "13159",
        "college": "MEDICI DE MAKATI COLLEGE, INC."
    },
    {
        "id": "13160",
        "college": "REPUBLICAN COLLEGE"
    },
    {
        "id": "13161",
        "college": "RIZAL TECHNOLOGICAL UNIVERSITY"
    },
    {
        "id": "13162",
        "college": "ROOSEVELT COLLEGE-MARIKINA"
    },
    {
        "id": "13163",
        "college": "ST. CAMILLUS COLLEGE SEMINARY"
    },
    {
        "id": "13164",
        "college": "ST. FRANCIS DIVINE COLLEGE"
    },
    {
        "id": "13166",
        "college": "SAINT FRANCIS OF ASSISI COLLEGE"
    },
    {
        "id": "13168",
        "college": "ST. JOSEPH'S COLLEGE OF QUEZON CITY"
    },
    {
        "id": "13169",
        "college": "ST. JUDE COLLEGE"
    },
    {
        "id": "13170",
        "college": "ST. PAUL UNIVERSITY-MANILA"
    },
    {
        "id": "13171",
        "college": "ST. PAUL UNIVERSITY-QUEZON CITY"
    },
    {
        "id": "13172",
        "college": "SAINT RITA COLLEGE-MANILA"
    },
    {
        "id": "13174",
        "college": "ST. SCHOLASTICA'S COLLEGE"
    },
    {
        "id": "13177",
        "college": "SAMSON COLLEGE OF SCIENCE AND TECHNOLOGY-QUEZON CITY"
    },
    {
        "id": "13178",
        "college": "SAN BEDA COLLEGE"
    },
    {
        "id": "13179",
        "college": "SAN CARLOS SEMINARY"
    },
    {
        "id": "13180",
        "college": "SAN JUAN DE DIOS EDUCATIONAL FOUNDATION"
    },
    {
        "id": "13181",
        "college": "SAN SEBASTIAN COLLEGE-RECOLETOS"
    },
    {
        "id": "13182",
        "college": "STA. CATALINA COLLEGE"
    },
    {
        "id": "13183",
        "college": "SANTA ISABEL COLLEGE OF MANILA"
    },
    {
        "id": "13185",
        "college": "SIENA COLLEGE"
    },
    {
        "id": "13186",
        "college": "SOUTHEASTERN COLLEGE"
    },
    {
        "id": "13188",
        "college": "ST. LUKE'S COLLEGE OF MEDICINE-WILLIAM H. QUASHA MEMORIAL"
    },
    {
        "id": "13191",
        "college": "STELLA MARIS COLLEGE"
    },
    {
        "id": "13192",
        "college": "SYSTEMS PLUS COMPUTER COLLEGE-QUEZON CITY"
    },
    {
        "id": "13193",
        "college": "TECHNOLOGICAL INSTITUTE OF THE PHILIPPINES-MANILA"
    },
    {
        "id": "13194",
        "college": "TECHNOLOGICAL INSTITUTE OF THE PHILIPPINES-QUEZON CITY"
    },
    {
        "id": "13195",
        "college": "TECHNOLOGICAL UNIVERSITY OF THE PHILIPPINES-MANILA"
    },
    {
        "id": "13197",
        "college": "TRINITY UNIVERSITY OF ASIA"
    },
    {
        "id": "13198",
        "college": "TECHNOLOGICAL UNIVERSITY OF THE PHILIPPINES-TAGUIG"
    },
    {
        "id": "13199",
        "college": "UNCIANO COLLEGES AND GENERAL HOSPITAL"
    },
    {
        "id": "13200",
        "college": "SOUTHEAST ASIAN COLLEGE"
    },
    {
        "id": "13201",
        "college": "UNIVERSITY OF THE EAST-RAMON MAGSAYSAY MEMORIAL MEDICAL CENTER"
    },
    {
        "id": "13202",
        "college": "THE UNIVERSITY OF MANILA"
    },
    {
        "id": "13203",
        "college": "UNIVERSITY OF SANTO TOMAS"
    },
    {
        "id": "13204",
        "college": "UNIVERSITY OF THE EAST-MANILA"
    },
    {
        "id": "13205",
        "college": "UNIVERSITY OF THE EAST-CALOOCAN"
    },
    {
        "id": "13206",
        "college": "UNIVERSITY OF THE PHILIPPINES-DILIMAN"
    },
    {
        "id": "13206a",
        "college": "UNIVERSITY OF THE PHILIPPINES-DILIMAN (PAMPANGA)"
    },
    {
        "id": "13206b",
        "college": "UNIVERSITY OF THE PHILIPPINES-DILIMAN (OLONGAPO CITY)"
    },
    {
        "id": "13207",
        "college": "UNIVERSITY OF THE PHILIPPINES-MANILA"
    },
    {
        "id": "13207a",
        "college": "UNIVERSITY OF THE PHILIPPINES-MANILA (PALO LEYTE)"
    },
    {
        "id": "13210",
        "college": "UST ANGELICUM COLLEGE, INC."
    },
    {
        "id": "13211",
        "college": "ASIAN COLLEGE OF SCIENCE AND TECHNOLOGY-CUBAO"
    },
    {
        "id": "13212",
        "college": "UNIVERSIDAD DE MANILA"
    },
    {
        "id": "13213",
        "college": "DON BOSCO CENTER OF STUDIES"
    },
    {
        "id": "13214",
        "college": "ABRAHAM DUMLAO COLLEGES OF THE PHILIPPINES"
    },
    {
        "id": "13215",
        "college": "FEU-EAST ASIA COLLEGE"
    },
    {
        "id": "13216",
        "college": "IETI COLLEGE-ALABANG"
    },
    {
        "id": "13218",
        "college": "OUR LADY OF PERPETUAL SUCCOR COLLEGE"
    },
    {
        "id": "13220",
        "college": "SAN BEDA COLLEGE-ALABANG"
    },
    {
        "id": "13221",
        "college": "ST. DOMINIC SAVIO COLLEGE"
    },
    {
        "id": "13222",
        "college": "ST. JOHN TECHNOLOGICAL COLLEGE OF THE PHILIPPINES"
    },
    {
        "id": "13223",
        "college": "STI COLLEGE-ALABANG"
    },
    {
        "id": "13224",
        "college": "STI COLLEGE-CUBAO"
    },
    {
        "id": "13225",
        "college": "STI COLLEGE-SHAW"
    },
    {
        "id": "13226",
        "college": "STI COLLEGE-GLOBAL CITY"
    },
    {
        "id": "13227",
        "college": "STI COLLEGE-CALOOCAN"
    },
    {
        "id": "13228",
        "college": "STI COLLEGE-MAKATI"
    },
    {
        "id": "13230",
        "college": "STI COLLEGE-MU\u00d1OZ EDSA"
    },
    {
        "id": "13231",
        "college": "STI COLLEGE-NOVALICHES"
    },
    {
        "id": "13232",
        "college": "STI COLLEGE-FAIRVIEW"
    },
    {
        "id": "13233",
        "college": "STI COLLEGE-TAFT"
    },
    {
        "id": "13234",
        "college": "STI COLLEGE-RECTO"
    },
    {
        "id": "13236",
        "college": "PHILIPPINE REHABILITATION INSTITUTE FOUNDATION"
    },
    {
        "id": "13237",
        "college": "IMMACULADA CONCEPCION COLLEGE"
    },
    {
        "id": "13239",
        "college": "WEST BAY COLLEGE"
    },
    {
        "id": "13240",
        "college": "SYSTEM PLUS COMPUTER COLLEGE-CALOOCAN"
    },
    {
        "id": "13242",
        "college": "ST. BERNADETTE COLLEGE OF ALABANG, INC."
    },
    {
        "id": "13243",
        "college": "CHILDREN OF MARY IMMACULATE COLLEGE"
    },
    {
        "id": "13245",
        "college": "NOVA COLLEGE"
    },
    {
        "id": "13246",
        "college": "INFORMATICS COLLEGE-MANILA"
    },
    {
        "id": "13249",
        "college": "THE FISHER VALLEY COLLEGE"
    },
    {
        "id": "13251",
        "college": "LA CONSOLACION COLLEGE-NOVALICHES"
    },
    {
        "id": "13253",
        "college": "NATIONAL DEFENSE COLLEGE"
    },
    {
        "id": "13254",
        "college": "PHILIPPINE PUBLIC SAFETY COLLEGE"
    },
    {
        "id": "13256",
        "college": "ABE INTERNATIONAL BUSINESS COLLEGE-MANILA"
    },
    {
        "id": "13257",
        "college": "AMA COMPUTER COLLEGE-CALOOCAN"
    },
    {
        "id": "13258",
        "college": "AMA COMPUTER COLLEGE-FAIRVIEW"
    },
    {
        "id": "13259",
        "college": "AMA COMPUTER COLLEGE-PARA\u00d1AQUE"
    },
    {
        "id": "13260",
        "college": "AMA COMPUTER COLLEGE-STA. MESA"
    },
    {
        "id": "13261",
        "college": "ASIA SCHOOL OF ARTS AND SCIENCES"
    },
    {
        "id": "13263",
        "college": "DIVINE MERCY COLLEGE FOUNDATION"
    },
    {
        "id": "13265",
        "college": "INFORMATICS COLLEGE-CALOOCAN"
    },
    {
        "id": "13267",
        "college": "INTERFACE COMPUTER COLLEGE-CALOOCAN"
    },
    {
        "id": "13269",
        "college": "OUR LADY OF FATIMA UNIVERSITY-QUEZON CITY"
    },
    {
        "id": "13270",
        "college": "OUR LADY OF LOURDES TECHNOLOGICAL COLLEGE"
    },
    {
        "id": "13272",
        "college": "ST. CLARE COLLEGE OF CALOOCAN"
    },
    {
        "id": "13274",
        "college": "STI COLLEGE - LAS PI\u00d1AS"
    },
    {
        "id": "13275",
        "college": "STI COLLEGE-PARA\u00d1AQUE"
    },
    {
        "id": "13276",
        "college": "DR. FILEMON C. AGUILAR MEMORIAL COLLEGE OF LAS PI\u00d1AS"
    },
    {
        "id": "13277",
        "college": "ASIA GRADUATE SCHOOL OF THEOLOGY"
    },
    {
        "id": "13280",
        "college": "AMA COMPUTER COLLEGE-LAS PI\u00d1AS"
    },
    {
        "id": "13282",
        "college": "AMA COMPUTER COLLEGE-PASIG CITY"
    },
    {
        "id": "13290",
        "college": "PAMANTASAN NG LUNGSOD NG PASIG"
    },
    {
        "id": "13292",
        "college": "WESLEYAN COLLEGE OF MANILA"
    },
    {
        "id": "13293",
        "college": "LORAL DOUGLAS WOOSLEY BETHANY COLLEGES"
    },
    {
        "id": "13294",
        "college": "STI COLLEGE-MARIKINA"
    },
    {
        "id": "13295",
        "college": "IETI COLLEGE OF SCIENCE AND TECHNOLOGY-MARIKINA"
    },
    {
        "id": "13296",
        "college": "MANILA BUSINESS COLLEGE FOUNDATION"
    },
    {
        "id": "13301",
        "college": "ACCESS COMPUTER AND TECHNICAL COLLEGES-MANILA"
    },
    {
        "id": "13302",
        "college": "KALAYAAN COLLEGE"
    },
    {
        "id": "13303",
        "college": "CRIMINAL JUSTICE COLLEGE"
    },
    {
        "id": "13304",
        "college": "ENTREPRENEURS SCHOOL OF ASIA"
    },
    {
        "id": "13305",
        "college": "ASIAN INSTITUTE OF COMPUTER STUDIES"
    },
    {
        "id": "13306",
        "college": "ST. MARY'S COLLEGE"
    },
    {
        "id": "13308",
        "college": "ABE INTERNATIONAL COLLEGE OF BUSINESS AND ACCOUNTANCY-CUBAO"
    },
    {
        "id": "13309",
        "college": "ABE INTERNATIONAL COLLEGE OF BUSINESS AND ECONOMICS-LAS PI\u00d1AS"
    },
    {
        "id": "13310",
        "college": "DEVELOPMENT ACADEMY OF THE PHILIPPINES"
    },
    {
        "id": "13311",
        "college": "NATIONAL CHRISTIAN LIFE COLLEGE"
    },
    {
        "id": "13312",
        "college": "GLOBAL CITY INNOVATIVE COLLEGE"
    },
    {
        "id": "13314",
        "college": "SOUTHVILLE INTERNATIONAL SCHOOL AND COLLEGES"
    },
    {
        "id": "13315",
        "college": "INFORMATION AND COMMUNICATIONS TECHNOLOGY ACADEMY"
    },
    {
        "id": "13316",
        "college": "OUR LADY OF GUADALUPE COLLEGES"
    },
    {
        "id": "13317",
        "college": "STI COLLEGE-QUEZON AVENUE"
    },
    {
        "id": "13319",
        "college": "THE MANILA TIMES COLLEGE"
    },
    {
        "id": "13321",
        "college": "ACCESS COMPUTER AND TECHNICAL COLLEGES-CUBAO"
    },
    {
        "id": "13322",
        "college": "IMMACULATE HEART OF MARY COLLEGE-PARA\u00d1AQUE"
    },
    {
        "id": "13323",
        "college": "POLYTECHNIC UNIVERSITY OF THE PHILIPPINES-QUEZON CITY CAMPUS"
    },
    {
        "id": "13324",
        "college": "LYCEUM OF ALABANG"
    },
    {
        "id": "13325",
        "college": "ROGATIONIST SEMINARY COLLEGE OF PHILOSOPHY"
    },
    {
        "id": "13326",
        "college": "LA CONSOLACION COLLEGE-PASIG"
    },
    {
        "id": "13328",
        "college": "GARDNER COLLEGE DILIMAN"
    },
    {
        "id": "13329",
        "college": "ABE INTERNATIONAL BUSINESS COLLEGE-CALOOCAN CITY"
    },
    {
        "id": "13330",
        "college": "INFORMATICS COLLEGE-EASTWOOD"
    },
    {
        "id": "13331",
        "college": "WCC AERONAUTICAL & TECHNOLOGICAL COLLEGE-NORTH MANILA"
    },
    {
        "id": "13333",
        "college": "INFORMATICS COLLEGE-NORTHGATE"
    },
    {
        "id": "13335",
        "college": "PAMANTASAN NG LUNGSOD NG VALENZUELA"
    },
    {
        "id": "13336",
        "college": "MARIE-BERNARDE COLLEGE"
    },
    {
        "id": "13337",
        "college": "MARY THE QUEEN COLLEGE OF QUEZON CITY"
    },
    {
        "id": "13338",
        "college": "ST. BERNADETTE OF LOURDES COLLEGE"
    },
    {
        "id": "13339",
        "college": "FLIGHT SCHOOL INTERNATIONAL"
    },
    {
        "id": "13340",
        "college": "CAPITOL MEDICAL CENTER COLLEGES"
    },
    {
        "id": "13341",
        "college": "SAINT PEDRO POVEDA COLLEGE"
    },
    {
        "id": "13343",
        "college": "NEW ENGLAND COLLEGE"
    },
    {
        "id": "13345",
        "college": "UNIVERSAL COLLEGES OF PARA\u00d1AQUE"
    },
    {
        "id": "13346",
        "college": "QUEZON CITY POLYTECHNIC UNIVERSITY"
    },
    {
        "id": "13347",
        "college": "PAMANTASAN NG LUNGSOD NG MARIKINA"
    },
    {
        "id": "13348",
        "college": "VALENZUELA CITY POLYTECHNIC COLLEGE"
    },
    {
        "id": "13349",
        "college": "SOUTH MANSFIELD COLLEGE"
    },
    {
        "id": "13351",
        "college": "ST. JOHN OF BEVERLY SCHOOL"
    },
    {
        "id": "13353",
        "college": "JESUS REIGNS CHRISTIAN COLLEGE FOUNDATION"
    },
    {
        "id": "13354",
        "college": "VILLAGERS MONTESSORI COLLEGE"
    },
    {
        "id": "13355",
        "college": "AMA SCHOOL OF MEDICINE"
    },
    {
        "id": "13356",
        "college": "STA. CECILIA COLLEGE"
    },
    {
        "id": "13357",
        "college": "ENDERUN COLLEGES"
    },
    {
        "id": "13358",
        "college": "PATEROS TECHNOLOGICAL COLLEGE"
    },
    {
        "id": "13359",
        "college": "MESSIAH COLLEGE FOUNDATION"
    },
    {
        "id": "13360",
        "college": "NATIONAL POLYTECHNIC COLLEGE OF SCIENCE AND TECHNOLOGY"
    },
    {
        "id": "13361",
        "college": "LADY OF LOURDES HOSPITAL & COLLEGES OF CAYBIGA"
    },
    {
        "id": "13362",
        "college": "COLLEGE OF ST. CATHERINE"
    },
    {
        "id": "13363",
        "college": "GRACE CHRISTIAN COLLEGE"
    },
    {
        "id": "13365",
        "college": "TAGUIG CITY UNIVERSITY"
    },
    {
        "id": "13367",
        "college": "CENTRO ESCOLAR UNIVERSITY-MAKATI"
    },
    {
        "id": "13369",
        "college": "PHILIPPINE CULTURAL COLLEGE"
    },
    {
        "id": "13370",
        "college": "DILIMAN COLLEGE"
    },
    {
        "id": "13371",
        "college": "COLEGIO DE STA. TERESA DE AVILA FOUNDATION"
    },
    {
        "id": "13372",
        "college": "THE ONE NATION ENTREPRENEUR SCHOOL"
    },
    {
        "id": "13373",
        "college": "BESTLINK COLLEGE OF THE PHILIPPINES"
    },
    {
        "id": "13374",
        "college": "GLOBAL RECIPROCAL COLLEGES"
    },
    {
        "id": "13375",
        "college": "GOLDEN LINK COLLEGE FOUNDATION"
    },
    {
        "id": "13376",
        "college": "PACIFIC INTERCONTINENTAL COLLEGE"
    },
    {
        "id": "13377",
        "college": "ACLC COLLEGE OF TAGUIG"
    },
    {
        "id": "13378",
        "college": "ASIAN INSTITUTE OF COMPUTER STUDIES-QUEZON CITY"
    },
    {
        "id": "13379",
        "college": "FAR EASTERN UNIVERSITY-MAKATI"
    },
    {
        "id": "13380",
        "college": "INFOTECH COLLEGE OF ARTS AND SCIENCES"
    },
    {
        "id": "13381",
        "college": "ST. DOMINIC INSTITUTE"
    },
    {
        "id": "13382",
        "college": "TRESTON INTERNATIONAL COLLEGE"
    },
    {
        "id": "13383",
        "college": "ABE INTERNATIONAL BUSINESS COLLEGE-MAKATI CITY"
    },
    {
        "id": "13384",
        "college": "ACCESS COMPUTER AND TECHNICAL COLLEGES-LAGRO"
    },
    {
        "id": "13385",
        "college": "UBIX INSTITUTE OF TECHNOLOGIES"
    },
    {
        "id": "13386",
        "college": "ABE INTERNATIONAL BUSINESS COLLEGE-COMMONWEALTH"
    },
    {
        "id": "13390",
        "college": "COLLEGE OF DIVINE WISDOM"
    },
    {
        "id": "13391",
        "college": "MERIDIAN INTERNATIONAL COLLEGE OF BUSINESS AND ARTS"
    },
    {
        "id": "13394",
        "college": "LA CONSOLACION COLLEGE-VALENZUELA"
    },
    {
        "id": "13395",
        "college": "FAR EAST INSTITUTE OF ARTS & SCIENCES FOUNDATION"
    },
    {
        "id": "13398",
        "college": "AMA COMPUTER COLLEGE-MANDALUYONG"
    },
    {
        "id": "13399",
        "college": "SOUTH SEED LPDH COLLEGE"
    },
    {
        "id": "13400",
        "college": "BETHEL BIBLE COLLEGE OF THE ASSEMBLIES OF GOD"
    },
    {
        "id": "13401",
        "college": "CHRIST THE KING COLLEGE OF SCIENCE AND TECHNOLOGY"
    },
    {
        "id": "13402",
        "college": "COLEGIO DE SAN GABRIEL ARCANGEL OF CALOOCAN"
    },
    {
        "id": "13403",
        "college": "ST. VINCENT DE FERRER COLLEGE OF CAMARIN"
    },
    {
        "id": "13405",
        "college": "DATAMEX COLLEGE OF SAINT ADELINE-FAIRVIEW"
    },
    {
        "id": "13406",
        "college": "ASIAN INSTITUTE OF COMPUTER STUDIES-BICUTAN"
    },
    {
        "id": "13407",
        "college": "ACCESS COMPUTER AND TECHNICAL COLLEGES-CAMARIN"
    },
    {
        "id": "13408",
        "college": "DATAMEX COLLEGE OF SAINT ADELINE-VALENZUELA"
    },
    {
        "id": "13409",
        "college": "SCHOOL OF FASHION AND THE ARTS"
    },
    {
        "id": "13410",
        "college": "ICI GLOBAL UNIVERSITY"
    },
    {
        "id": "13411",
        "college": "SOUTHVILLE INTERNATIONAL SCHOOL"
    },
    {
        "id": "13412",
        "college": "ST. THERESE OF THE CHILD JESUS INSTITUTE OF ARTS AND SCIENCES"
    },
    {
        "id": "13413",
        "college": "PNTC COLLEGES-MANILA"
    },
    {
        "id": "13414",
        "college": "ARELLANO UNIVERSITY-MANDALUYONG"
    },
    {
        "id": "13415",
        "college": "LA VERDAD CHRISTIAN COLLEGE-CALOOCAN"
    },
    {
        "id": "13416",
        "college": "RIZAL TECHNOLOGICAL UNIVERSITY-PASIG"
    },
    {
        "id": "13417",
        "college": "CENTER FOR CULINARY ARTS"
    },
    {
        "id": "13418",
        "college": "COLLEGE OF ARTS AND SCIENCES OF ASIA AND THE PACIFIC"
    },
    {
        "id": "13419",
        "college": "ECLARO ACADEMY"
    },
    {
        "id": "13421",
        "college": "ROMARINDA INTERNATIONAL COLLEGE"
    },
    {
        "id": "13422",
        "college": "ASIA HARVESTERS COLLEGE AND SEMINARY"
    },
    {
        "id": "13423",
        "college": "DON CARLO CAVINA SCHOOL"
    },
    {
        "id": "13424",
        "college": "INTEGRATED INNOVATION AND HOSPITALITY COLLEGES"
    },
    {
        "id": "13425",
        "college": "INTERNATIONAL SCHOOL OF ASIA AND THE PACIFIC"
    },
    {
        "id": "13426",
        "college": "PHILIPPINE SCHOOL OF INTERIOR DESIGN- AHLEN INSTITUTE"
    },
    {
        "id": "13427",
        "college": "RECOLETOS SCHOOL OF THEOLOGY"
    },
    {
        "id": "13428",
        "college": "DR. JOSE FABELLA MEMORIAL HOSPITAL SCHOOL OF MIDWIFERY"
    },
    {
        "id": "13429",
        "college": "CIIT COLLEGE OF ARTS AND TECHNOLOGY"
    },
    {
        "id": "13430",
        "college": "SOUTHEAST ASIA CHRISTIAN COLLEGE"
    },
    {
        "id": "13431",
        "college": "DATAMEX COLLEGE OF SAINT ADELINE-PARA\u00d1AQUE"
    },
    {
        "id": "13432",
        "college": "MFI FOUNDATION"
    },
    {
        "id": "13435",
        "college": "GUANG MING COLLEGE"
    },
    {
        "id": "13436",
        "college": "ASIAN INSTITUTE OF SCIENCE AND TECHNOLOGY"
    },
    {
        "id": "13437",
        "college": "ASIAN SCHOOL OF AVIATION PROFESSIONAL"
    },
    {
        "id": "13438",
        "college": "FEU INSTITUTE OF TECHNOLOGY"
    },
    {
        "id": "13439",
        "college": "MAKATI SCIENCE TECHNOLOGICAL INSTITUTE OF THE PHILIPPINES"
    },
    {
        "id": "13440",
        "college": "ELECTRON COLLEGE OF TECHNICAL EDUCATION"
    },
    {
        "id": "13441",
        "college": "MARIANUM COLLEGE"
    },
    {
        "id": "13442",
        "college": "METROPOLITAN INSTITUTE OF ARTS AND SCIENCES"
    },
    {
        "id": "13443",
        "college": "SAPPHIRE INTERNATIONAL AVIATION ACADEMY"
    },
    {
        "id": "14001",
        "college": "ABRA STATE INSTITUTE OF SCIENCE AND TECHNOLOGY-BANGUED"
    },
    {
        "id": "14002",
        "college": "ABRA STATE INSTITUTE OF SCIENCE AND TECHNOLOGY-MAIN"
    },
    {
        "id": "14003",
        "college": "ABRA VALLEY COLLEGES"
    },
    {
        "id": "14004",
        "college": "APAYAO STATE COLLEGE-MAIN"
    },
    {
        "id": "14005",
        "college": "BAGUIO CENTRAL UNIVERSITY"
    },
    {
        "id": "14006",
        "college": "UNIVERSITY OF THE CORDILLERAS"
    },
    {
        "id": "14007",
        "college": "BENGUET STATE UNIVERSITY-BOKOD CAMPUS"
    },
    {
        "id": "14008",
        "college": "BENGUET STATE UNIVERSITY-MAIN"
    },
    {
        "id": "14008a",
        "college": "BENGUET STATE UNIVERSITY-OPEN UNIVERSITY"
    },
    {
        "id": "14009",
        "college": "BENGUET STATE UNIVERSITY-BUGUIAS CAMPUS"
    },
    {
        "id": "14010",
        "college": "CORDILLERA CAREER DEVELOPMENT COLLEGE"
    },
    {
        "id": "14011",
        "college": "DIVINE WORD COLLEGE OF BANGUED"
    },
    {
        "id": "14012",
        "college": "IFUGAO STATE UNIVERSITY - LAGAWE CAMPUS"
    },
    {
        "id": "14013",
        "college": "IFUGAO STATE UNIVERSITY - MAIN"
    },
    {
        "id": "14014",
        "college": "IFUGAO STATE UNIVERSITY - POTIA"
    },
    {
        "id": "14015",
        "college": "KALINGA STATE UNIVERSITY-MAIN"
    },
    {
        "id": "14016",
        "college": "PHILIPPINE NAZARENE COLLEGE"
    },
    {
        "id": "14017",
        "college": "MOUNTAIN PROVINCE STATE POLYTECHNIC COLLEGE-MAIN"
    },
    {
        "id": "14019",
        "college": "MOUNTAIN PROVINCE STATE POLYTECHNIC COLLEGE-TADIAN"
    },
    {
        "id": "14020",
        "college": "PINES CITY COLLEGES"
    },
    {
        "id": "14021",
        "college": "SAINT LOUIS COLLEGE OF BULANAO"
    },
    {
        "id": "14022",
        "college": "SAINT LOUIS UNIVERSITY"
    },
    {
        "id": "14023",
        "college": "SAN PABLO MAJOR SEMINARY"
    },
    {
        "id": "14024",
        "college": "CASICIACO RECOLETOS SEMINARY"
    },
    {
        "id": "14026",
        "college": "UNIVERSITY OF BAGUIO"
    },
    {
        "id": "14027",
        "college": "UNIVERSITY OF THE PHILIPPINES-BAGUIO"
    },
    {
        "id": "14028",
        "college": "EASTER COLLEGE"
    },
    {
        "id": "14029",
        "college": "KALINGA STATE UNIVERSITY-DAGUPAN"
    },
    {
        "id": "14030",
        "college": "PHILIPPINE MILITARY ACADEMY"
    },
    {
        "id": "14031",
        "college": "APAYAO STATE COLLEGE-LUNA"
    },
    {
        "id": "14032",
        "college": "KEYSTONE COLLEGE"
    },
    {
        "id": "14034",
        "college": "IFUGAO STATE UNIVERSITY - TINOC"
    },
    {
        "id": "14035",
        "college": "STI EDUCATION GROUP SERVICES"
    },
    {
        "id": "14036",
        "college": "BAGUIO COLLEGE OF TECHNOLOGY"
    },
    {
        "id": "14037",
        "college": "BVS COLLEGE"
    },
    {
        "id": "14038",
        "college": "BAGUIO BENGUET CHRISTIAN COLLEGES METRO BAGUIO"
    },
    {
        "id": "14039",
        "college": "CORDILLERA A+ COMPUTER TECHNOLOGY COLLEGE"
    },
    {
        "id": "14040",
        "college": "AMA COMPUTER COLLEGE-BAGUIO"
    },
    {
        "id": "14042",
        "college": "DATA CENTER COLLEGE OF THE PHILIPPINES OF BANGUED-ABRA"
    },
    {
        "id": "14043",
        "college": "KALINGA COLLEGES OF SCIENCE AND TECHNOLOGY"
    },
    {
        "id": "14045",
        "college": "DATA CENTER COLLEGE OF THE PHILIPPINES OF BAGUIO CITY, INC."
    },
    {
        "id": "14047",
        "college": "PHILIPPINES WOMEN'S UNIVERSITY-BAGUIO CITY"
    },
    {
        "id": "14049",
        "college": "REGENT INTERNATIONAL COLLEGE (FORMERLY BAGUIO CHRISTIAN MISSION INTERNATIONAL COLLEGE)"
    },
    {
        "id": "14050",
        "college": "KING'S COLLEGE OF THE PHILIPPINES-BENGUET"
    },
    {
        "id": "14051",
        "college": "SAINT TONIS COLLEGE"
    },
    {
        "id": "14053",
        "college": "BSBT COLLEGE"
    },
    {
        "id": "14054",
        "college": "XIJEN COLLEGE OF MT. PROVINCE"
    },
    {
        "id": "14056",
        "college": "BAGUIO CITY ACADEMY COLLEGES"
    },
    {
        "id": "14058",
        "college": "KALINGA STATE UNIVERSITY-RIZAL"
    },
    {
        "id": "14059",
        "college": "REMNANT INTERNATIONAL COLLEGE"
    },
    {
        "id": "14062",
        "college": "INTERNATIONAL SCHOOL OF ASIA AND THE PACIFIC"
    },
    {
        "id": "14063",
        "college": "PHILIPPINE COLLEGE OF MINISTRY"
    },
    {
        "id": "14064",
        "college": "CONCORDIA COLLEGE OF BENGUET"
    },
    {
        "id": "14065",
        "college": "IFUGAO STATE UNIVERSITY-HAPAO"
    },
    {
        "id": "14066",
        "college": "IFUGAO STATE UNIVERSITY-AGUINALDO"
    },
    {
        "id": "15001",
        "college": "GANI L. ABPI COLLEGE"
    },
    {
        "id": "15002",
        "college": "CENTRAL SULU COLLEGE"
    },
    {
        "id": "15003",
        "college": "HADJI BUTU SCHOOL OF ARTS AND TRADES"
    },
    {
        "id": "15004",
        "college": "LANAO AGRICULTURAL COLLEGE"
    },
    {
        "id": "15005",
        "college": "LAPAK AGRICULTURAL SCHOOL"
    },
    {
        "id": "15006",
        "college": "MINDANAO STATE UNIVERSITY-MAGUINDANAO"
    },
    {
        "id": "15007",
        "college": "MINDANAO STATE UNIVERSITY-SULU DEVELOPMENT TECHNICAL COLLEGE"
    },
    {
        "id": "15008",
        "college": "MINDANAO STATE UNIVERSITY-TAWI-TAWI COLLEGE OF TECHNOLOGY AND OCEANOGRAPHY"
    },
    {
        "id": "15009",
        "college": "NOTRE DAME OF JOLO COLLEGE"
    },
    {
        "id": "15010",
        "college": "PARANG FOUNDATION COLLEGE"
    },
    {
        "id": "15011",
        "college": "SHARIFF KABUNSUAN COLLEGE (ANNEX)"
    },
    {
        "id": "15012",
        "college": "SULTAN KUDARAT ISLAMIC ACADEMY FOUNDATION COLLEGE"
    },
    {
        "id": "15013",
        "college": "SULU STATE COLLEGE"
    },
    {
        "id": "15014",
        "college": "TAWI-TAWI REGIONAL AGRICULTURAL COLLEGE"
    },
    {
        "id": "15014a",
        "college": "TAWI-TAWI REGIONAL AGRICULTURAL COLLEGE - TAWAWAKAN"
    },
    {
        "id": "15014b",
        "college": "TAWI-TAWI REGIONAL AGRICULTURAL COLLEGE - LANGUYAN"
    },
    {
        "id": "15014c",
        "college": "TAWI-TAWI REGIONAL AGRICULTURAL COLLEGE-SIMUNUL"
    },
    {
        "id": "15014d",
        "college": "TAWI-TAWI REGIONAL AGRICULTURAL COLLEGE - SIBUTU"
    },
    {
        "id": "15015",
        "college": "UNDA MEMORIAL NATIONAL AGRICULTURAL SCHOOL"
    },
    {
        "id": "15017",
        "college": "UPI AGRICULTURAL SCHOOL-PROVINCIAL TECHNICAL INSTITUTE OF AGRICULTURE"
    },
    {
        "id": "15019",
        "college": "ADIONG MEMORIAL POLYTECHNIC STATE COLLEGE"
    },
    {
        "id": "15020",
        "college": "BALABAGAN TRADE SCHOOL"
    },
    {
        "id": "15023",
        "college": "DEL SUR GOOD SHEPHERD COLLEGE"
    },
    {
        "id": "15025",
        "college": "SOUTHWESTERN MINDANAO ISLAMIC INSTITUTE"
    },
    {
        "id": "15026",
        "college": "TAWI-TAWI SCHOOL OF MIDWIFERY"
    },
    {
        "id": "15027",
        "college": "ABUBAKAR COMPUTER LEARNING CENTER FOUNDATION"
    },
    {
        "id": "15028",
        "college": "LANAO EDUCATIONAL INSTITUTE"
    },
    {
        "id": "15029",
        "college": "MAHARDIKA INSTITUTE OF TECHNOLOGY"
    },
    {
        "id": "15031",
        "college": "DANSALAN POLYTECHNIC COLLEGE"
    },
    {
        "id": "15032",
        "college": "PHILIPPINE MUSLIM TEACHERS' COLLEGE"
    },
    {
        "id": "15033",
        "college": "SAL FOUNDATION COLLEGE"
    },
    {
        "id": "15034",
        "college": "ADIONG MEMORIAL COLLEGE FOUNDATION"
    },
    {
        "id": "15035",
        "college": "MINDANAO AUTONOMOUS COLLEGE FOUNDATION"
    },
    {
        "id": "15036",
        "college": "SPA COLLEGE"
    },
    {
        "id": "15037",
        "college": "DATU IBRAHIM PAGLAS MEMORIAL COLLEGE"
    },
    {
        "id": "15038",
        "college": "CALI PARAMEDICAL COLLEGE FOUNDATION"
    },
    {
        "id": "15039",
        "college": "MASIRICAMPO-ABANTAS MEMORIAL COLLEGE"
    },
    {
        "id": "15040",
        "college": "MARAWI ISLAMIC COLLEGE"
    },
    {
        "id": "15041",
        "college": "SAFRULLAH M. DIPATUAN FOUNDATION ACADEMY"
    },
    {
        "id": "15042",
        "college": "SOUTH UPI COLLEGE"
    },
    {
        "id": "15043",
        "college": "ST. BENEDICT COLLEGE OF MAGUINDANAO"
    },
    {
        "id": "15044",
        "college": "MARIAM SCHOOL OF NURSING"
    },
    {
        "id": "15047",
        "college": "LANAO ISLAMIC PARAMEDICAL COLLEGE FOUNDATION"
    },
    {
        "id": "15048",
        "college": "REGIONAL MADRASAH GRADUATE ACADEMY"
    },
    {
        "id": "15049",
        "college": "LAKE LANAO COLLEGE"
    },
    {
        "id": "15050",
        "college": "WISDOM INTERNATIONAL SCHOOL FOR HIGHER EDUCATION STUDIES"
    },
    {
        "id": "15052",
        "college": "DATU BLO UMPAR ADIONG AGRICULTURAL SCHOOL FOUNDATION"
    },
    {
        "id": "15054",
        "college": "BAI MALGEN MAMA COLLEGE"
    },
    {
        "id": "15055",
        "college": "EASTERN KUTAWATO COLLEGE"
    },
    {
        "id": "15056",
        "college": "RC-AL KHWARIZMI INTERNATIONAL COLLEGE FOUNDATION"
    },
    {
        "id": "15057",
        "college": "MINDANAO INSTITUTE OF HEALTHCARE PROFESSIONALS"
    },
    {
        "id": "15058",
        "college": "HARDAM FURIGAY COLLEGES FOUNDATION"
    },
    {
        "id": "15059",
        "college": "UNIVERSITY OF SOUTHERN MINDANAO - BULUAN"
    },
    {
        "id": "15060",
        "college": "PHILIPPINE ENGINEERING AND AGRO-INDUSTRIAL COLLEGE"
    },
    {
        "id": "15061",
        "college": "ILLANA BAY INTEGRATED COMPUTER COLLEGE"
    },
    {
        "id": "15062",
        "college": "KHADIJAH MOHAMMAD ISLAMIC ACADEMY"
    },
    {
        "id": "15063",
        "college": "IRANUN FOUNDATION COLLEGE"
    },
    {
        "id": "15064",
        "college": "LANAO CENTRAL COLLEGE"
    },
    {
        "id": "15065",
        "college": "SULU COLLEGE OF TECHNOLOGY"
    },
    {
        "id": "15066",
        "college": "ENTHUSIASTIC COLLEGE"
    },
    {
        "id": "15068",
        "college": "HADJI DATU SAIDONA PENDATUN FOUNDATION COLLEGE"
    },
    {
        "id": "15069",
        "college": "GENERAL DIAMONGUN K. MANGONDATO COLLEGE OF AGRICULTURE AND FISHERIES"
    },
    {
        "id": "15070",
        "college": "AL BANGSAMORO SHARI'AH AND PROFESSIONAL EDUCATION COLLEGE"
    },
    {
        "id": "15071",
        "college": "AS-SALIHEIN INTEGRATED SCHOOL FOUNDATION, INC."
    },
    {
        "id": "15072",
        "college": "MINDANAO AUTONOMOUS COLLEGE FOUNDATION-MALUSO"
    },
    {
        "id": "15073",
        "college": "JAMIATU DANSALAN AL-ISLAMIA FOUNDATION"
    },
    {
        "id": "15074",
        "college": "MUSLIM MINDANAO INTEGRATED COLLEGE ACADEMY"
    },
    {
        "id": "15075",
        "college": "MARANAO ISLAMIC INSTITUTE-MA'HAD MARANAO AL-ISLAMIE"
    },
    {
        "id": "15076",
        "college": "BINNOR PANGANDAMAN INTEGRATED COLLEGE"
    },
    {
        "id": "15077",
        "college": "COLEGIO DE UPI"
    },
    {
        "id": "15078",
        "college": "LAMITAN TECHNICAL INSTITUTE, INC."
    },
    {
        "id": "15079",
        "college": "MINDANAON INTEGRATED ACADEMY"
    },
    {
        "id": "15080",
        "college": "UNIVERSAL COLLEGE FOUNDATION OF SOUTHEAST ASIA AND THE PACIFIC"
    },
    {
        "id": "15081",
        "college": "TAMPARAN POPULACE ISLAMIC COLLEGE"
    },
    {
        "id": "15082",
        "college": "PHILIPPINE LAST FRONTIER COLLEGE"
    },
    {
        "id": "15083",
        "college": "IQRA DEVELOPMENT ACADEMY"
    },
    {
        "id": "15084",
        "college": "ASMA KHADIJAH ISLAMIC ACADEMY"
    },
    {
        "id": "15085",
        "college": "TAWI-TAWI CRIMINAL JUSTICE COLLEGE"
    },
    {
        "id": "15086",
        "college": "VMC ASIAN COLLEGE FOUNDATION, INC."
    },
    {
        "id": "15087",
        "college": "UNIVERSAL COLLEGE FOUNDATION OF SOUTHEAST ASIA AND THE PACIFIC"
    },
    {
        "id": "16003",
        "college": "SIARGAO ISLAND INSTITUTE OF TECHNOLOGY"
    },
    {
        "id": "16004",
        "college": "CARAGA INSTITUTE OF TECHNOLOGY"
    },
    {
        "id": "16005",
        "college": "DE LA SALLE JOHN BOSCO COLLEGE"
    },
    {
        "id": "16006",
        "college": "MT. CARMEL COLLEGE OF SAN FRANCISCO"
    },
    {
        "id": "16009",
        "college": "SURIGAO STATE COLLEGE OF TECHNOLOGY-MALIMONO"
    },
    {
        "id": "16010",
        "college": "SAINT MICHAEL COLLEGE OF CARAGA"
    },
    {
        "id": "16011",
        "college": "SOUTHWAY COLLEGE OF TECHNOLOGY"
    },
    {
        "id": "16012",
        "college": "HOLY CHILD COLLEGES OF BUTUAN CITY"
    },
    {
        "id": "16013",
        "college": "STI COLLEGE-SURIGAO"
    },
    {
        "id": "16015",
        "college": "BALITE INSTITUTE OF TECHNOLOGY-BUTUAN"
    },
    {
        "id": "16017",
        "college": "SAINT PETER COLLEGE SEMINARY"
    },
    {
        "id": "16018",
        "college": "BUCAS GRANDE FOUNDATION COLLEGE"
    },
    {
        "id": "16019",
        "college": "ACLC COLLEGE OF BUTUAN CITY"
    },
    {
        "id": "16021",
        "college": "HINATUAN SOUTHERN COLLEGE"
    },
    {
        "id": "16022",
        "college": "PHILIPPINE ELECTRONICS AND COMMUNICATION INSTITUTE OF TECHNOLOGY"
    },
    {
        "id": "16026",
        "college": "CANDELARIA INSTITUTE OF TECHNOLOGY OF CABADBARAN"
    },
    {
        "id": "16027",
        "college": "SURIGAO DOCTORS' COLLEGE"
    },
    {
        "id": "16028",
        "college": "SURIGAO STATE COLLEGE OF TECHNOLOGY-MAINIT"
    },
    {
        "id": "17001",
        "college": "SOUTHWESTERN INSTITUTE OF BUSINESS AND TECHNOLOGY"
    },
    {
        "id": "17002",
        "college": "PARADIGM COLLEGES OF SCIENCE AND TECHNOLOGY"
    },
    {
        "id": "17003",
        "college": "ERHARD SYSTEMS TECHNOLOGICAL INSTITUTE"
    },
    {
        "id": "17004",
        "college": "INSTITUTE OF BUSINESS SCIENCE AND MEDICAL ARTS"
    },
    {
        "id": "17006",
        "college": "PHILIPPINE CENTRAL ISLANDS COLLEGE FOUNDATION"
    },
    {
        "id": "17007",
        "college": "ACLC COLLEGE OF CALAPAN"
    },
    {
        "id": "17008",
        "college": "PINAMALAYAN MARITIME FOUNDATION AND TECHNOLOGICAL COLLEGE"
    },
    {
        "id": "17009",
        "college": "STI COLLEGE-PUERTO PRINCESA"
    },
    {
        "id": "17010",
        "college": "CITY COLLEGE OF CALAPAN"
    },
    {
        "id": "17011",
        "college": "PALAWAN STATE UNIVERSITY-LINAPACAN"
    },
    {
        "id": "17012",
        "college": "PALAWAN STATE UNIVERSITY-SAN RAFAEL, PUERTO PRINCESA CITY"
    },
    {
        "id": "17013",
        "college": "ROMBLON STATE UNIVERSITY-SAN JOSE CAMPUS"
    },
    {
        "id": "17016",
        "college": "PALAWAN STATE UNIVERSITY-SAN VICENTE"
    },
    {
        "id": "17018",
        "college": "BACO COMMUNITY COLLEGE"
    },
    {
        "id": "17019",
        "college": "ERHARD SCIENCE AND TECHNOLOGICAL INSTITUTE-ORIENTAL MINDORO"
    },
    {
        "id": "17020",
        "college": "Others"
    }

];

export const collageList = [...rawCollageList].sort((a, b) =>
    a.college.localeCompare(b.college, 'en', { sensitivity: 'base' })
);
