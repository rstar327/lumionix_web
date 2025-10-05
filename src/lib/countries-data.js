// Comprehensive countries and states data for worldwide payment system
export const countries = [
  { 
    code: "US", 
    name: "United States", 
    hasStates: true,
    phoneCode: "+1",
    postalCodeFormat: "#####-####",
    currency: "USD"
  },
  { 
    code: "CA", 
    name: "Canada", 
    hasStates: true,
    phoneCode: "+1",
    postalCodeFormat: "A#A #A#",
    currency: "CAD"
  },
  { 
    code: "AU", 
    name: "Australia", 
    hasStates: true,
    phoneCode: "+61",
    postalCodeFormat: "####",
    currency: "AUD"
  },
  { 
    code: "GB", 
    name: "United Kingdom", 
    hasStates: false,
    phoneCode: "+44",
    postalCodeFormat: "A#A #A#",
    currency: "GBP"
  },
  { 
    code: "DE", 
    name: "Germany", 
    hasStates: true,
    phoneCode: "+49",
    postalCodeFormat: "#####",
    currency: "EUR"
  },
  { 
    code: "FR", 
    name: "France", 
    hasStates: false,
    phoneCode: "+33",
    postalCodeFormat: "#####",
    currency: "EUR"
  },
  { 
    code: "IT", 
    name: "Italy", 
    hasStates: false,
    phoneCode: "+39",
    postalCodeFormat: "#####",
    currency: "EUR"
  },
  { 
    code: "ES", 
    name: "Spain", 
    hasStates: false,
    phoneCode: "+34",
    postalCodeFormat: "#####",
    currency: "EUR"
  },
  { 
    code: "ET", 
    name: "Ethiopia", 
    hasStates: false,
    phoneCode: "+251",
    postalCodeFormat: "####",
    currency: "ETB"
  },
  { 
    code: "NG", 
    name: "Nigeria", 
    hasStates: false,
    phoneCode: "+234",
    postalCodeFormat: "#####",
    currency: "NGN"
  },
  { 
    code: "KE", 
    name: "Kenya", 
    hasStates: false,
    phoneCode: "+254",
    postalCodeFormat: "#####",
    currency: "KES"
  },
  { 
    code: "ZA", 
    name: "South Africa", 
    hasStates: false,
    phoneCode: "+27",
    postalCodeFormat: "####",
    currency: "ZAR"
  },
  { 
    code: "EG", 
    name: "Egypt", 
    hasStates: false,
    phoneCode: "+20",
    postalCodeFormat: "#####",
    currency: "EGP"
  },
  { 
    code: "MA", 
    name: "Morocco", 
    hasStates: false,
    phoneCode: "+212",
    postalCodeFormat: "#####",
    currency: "MAD"
  },
  { 
    code: "TN", 
    name: "Tunisia", 
    hasStates: false,
    phoneCode: "+216",
    postalCodeFormat: "####",
    currency: "TND"
  },
  { 
    code: "DZ", 
    name: "Algeria", 
    hasStates: false,
    phoneCode: "+213",
    postalCodeFormat: "#####",
    currency: "DZD"
  },
  { 
    code: "LY", 
    name: "Libya", 
    hasStates: false,
    phoneCode: "+218",
    postalCodeFormat: "#####",
    currency: "LYD"
  },
  { 
    code: "SD", 
    name: "Sudan", 
    hasStates: false,
    phoneCode: "+249",
    postalCodeFormat: "#####",
    currency: "SDG"
  },
  { 
    code: "SS", 
    name: "South Sudan", 
    hasStates: false,
    phoneCode: "+211",
    postalCodeFormat: "#####",
    currency: "SSP"
  },
  { 
    code: "ER", 
    name: "Eritrea", 
    hasStates: false,
    phoneCode: "+291",
    postalCodeFormat: "#####",
    currency: "ERN"
  },
  { 
    code: "DJ", 
    name: "Djibouti", 
    hasStates: false,
    phoneCode: "+253",
    postalCodeFormat: "#####",
    currency: "DJF"
  },
  { 
    code: "SO", 
    name: "Somalia", 
    hasStates: false,
    phoneCode: "+252",
    postalCodeFormat: "#####",
    currency: "SOS"
  },
  { 
    code: "UG", 
    name: "Uganda", 
    hasStates: false,
    phoneCode: "+256",
    postalCodeFormat: "#####",
    currency: "UGX"
  },
  { 
    code: "TZ", 
    name: "Tanzania", 
    hasStates: false,
    phoneCode: "+255",
    postalCodeFormat: "#####",
    currency: "TZS"
  },
  { 
    code: "RW", 
    name: "Rwanda", 
    hasStates: false,
    phoneCode: "+250",
    postalCodeFormat: "#####",
    currency: "RWF"
  },
  { 
    code: "BI", 
    name: "Burundi", 
    hasStates: false,
    phoneCode: "+257",
    postalCodeFormat: "#####",
    currency: "BIF"
  },
  { 
    code: "IN", 
    name: "India", 
    hasStates: true,
    phoneCode: "+91",
    postalCodeFormat: "######",
    currency: "INR"
  },
  { 
    code: "CN", 
    name: "China", 
    hasStates: true,
    phoneCode: "+86",
    postalCodeFormat: "######",
    currency: "CNY"
  },
  { 
    code: "JP", 
    name: "Japan", 
    hasStates: false,
    phoneCode: "+81",
    postalCodeFormat: "###-####",
    currency: "JPY"
  },
  { 
    code: "KR", 
    name: "South Korea", 
    hasStates: false,
    phoneCode: "+82",
    postalCodeFormat: "###-###",
    currency: "KRW"
  },
  { 
    code: "TH", 
    name: "Thailand", 
    hasStates: false,
    phoneCode: "+66",
    postalCodeFormat: "#####",
    currency: "THB"
  },
  { 
    code: "VN", 
    name: "Vietnam", 
    hasStates: false,
    phoneCode: "+84",
    postalCodeFormat: "######",
    currency: "VND"
  },
  { 
    code: "PH", 
    name: "Philippines", 
    hasStates: false,
    phoneCode: "+63",
    postalCodeFormat: "####",
    currency: "PHP"
  },
  { 
    code: "MY", 
    name: "Malaysia", 
    hasStates: false,
    phoneCode: "+60",
    postalCodeFormat: "#####",
    currency: "MYR"
  },
  { 
    code: "SG", 
    name: "Singapore", 
    hasStates: false,
    phoneCode: "+65",
    postalCodeFormat: "######",
    currency: "SGD"
  },
  { 
    code: "ID", 
    name: "Indonesia", 
    hasStates: false,
    phoneCode: "+62",
    postalCodeFormat: "#####",
    currency: "IDR"
  },
  { 
    code: "BR", 
    name: "Brazil", 
    hasStates: true,
    phoneCode: "+55",
    postalCodeFormat: "#####-###",
    currency: "BRL"
  },
  { 
    code: "MX", 
    name: "Mexico", 
    hasStates: true,
    phoneCode: "+52",
    postalCodeFormat: "#####",
    currency: "MXN"
  },
  { 
    code: "AR", 
    name: "Argentina", 
    hasStates: false,
    phoneCode: "+54",
    postalCodeFormat: "####",
    currency: "ARS"
  },
  { 
    code: "CL", 
    name: "Chile", 
    hasStates: false,
    phoneCode: "+56",
    postalCodeFormat: "#######",
    currency: "CLP"
  },
  { 
    code: "PE", 
    name: "Peru", 
    hasStates: false,
    phoneCode: "+51",
    postalCodeFormat: "#####",
    currency: "PEN"
  },
  { 
    code: "CO", 
    name: "Colombia", 
    hasStates: false,
    phoneCode: "+57",
    postalCodeFormat: "#####",
    currency: "COP"
  },
  { 
    code: "VE", 
    name: "Venezuela", 
    hasStates: false,
    phoneCode: "+58",
    postalCodeFormat: "####",
    currency: "VES"
  },
  { 
    code: "EC", 
    name: "Ecuador", 
    hasStates: false,
    phoneCode: "+593",
    postalCodeFormat: "######",
    currency: "USD"
  },
  { 
    code: "BO", 
    name: "Bolivia", 
    hasStates: false,
    phoneCode: "+591",
    postalCodeFormat: "####",
    currency: "BOB"
  },
  { 
    code: "PY", 
    name: "Paraguay", 
    hasStates: false,
    phoneCode: "+595",
    postalCodeFormat: "####",
    currency: "PYG"
  },
  { 
    code: "UY", 
    name: "Uruguay", 
    hasStates: false,
    phoneCode: "+598",
    postalCodeFormat: "#####",
    currency: "UYU"
  },
  { 
    code: "RU", 
    name: "Russia", 
    hasStates: false,
    phoneCode: "+7",
    postalCodeFormat: "######",
    currency: "RUB"
  },
  { 
    code: "UA", 
    name: "Ukraine", 
    hasStates: false,
    phoneCode: "+380",
    postalCodeFormat: "#####",
    currency: "UAH"
  },
  { 
    code: "BY", 
    name: "Belarus", 
    hasStates: false,
    phoneCode: "+375",
    postalCodeFormat: "######",
    currency: "BYN"
  },
  { 
    code: "PL", 
    name: "Poland", 
    hasStates: false,
    phoneCode: "+48",
    postalCodeFormat: "##-###",
    currency: "PLN"
  },
  { 
    code: "CZ", 
    name: "Czech Republic", 
    hasStates: false,
    phoneCode: "+420",
    postalCodeFormat: "### ##",
    currency: "CZK"
  },
  { 
    code: "SK", 
    name: "Slovakia", 
    hasStates: false,
    phoneCode: "+421",
    postalCodeFormat: "### ##",
    currency: "EUR"
  },
  { 
    code: "HU", 
    name: "Hungary", 
    hasStates: false,
    phoneCode: "+36",
    postalCodeFormat: "####",
    currency: "HUF"
  },
  { 
    code: "RO", 
    name: "Romania", 
    hasStates: false,
    phoneCode: "+40",
    postalCodeFormat: "######",
    currency: "RON"
  },
  { 
    code: "BG", 
    name: "Bulgaria", 
    hasStates: false,
    phoneCode: "+359",
    postalCodeFormat: "####",
    currency: "BGN"
  },
  { 
    code: "HR", 
    name: "Croatia", 
    hasStates: false,
    phoneCode: "+385",
    postalCodeFormat: "#####",
    currency: "EUR"
  },
  { 
    code: "SI", 
    name: "Slovenia", 
    hasStates: false,
    phoneCode: "+386",
    postalCodeFormat: "####",
    currency: "EUR"
  },
  { 
    code: "AT", 
    name: "Austria", 
    hasStates: false,
    phoneCode: "+43",
    postalCodeFormat: "####",
    currency: "EUR"
  },
  { 
    code: "CH", 
    name: "Switzerland", 
    hasStates: false,
    phoneCode: "+41",
    postalCodeFormat: "####",
    currency: "CHF"
  },
  { 
    code: "NL", 
    name: "Netherlands", 
    hasStates: false,
    phoneCode: "+31",
    postalCodeFormat: "#### ##",
    currency: "EUR"
  },
  { 
    code: "BE", 
    name: "Belgium", 
    hasStates: false,
    phoneCode: "+32",
    postalCodeFormat: "####",
    currency: "EUR"
  },
  { 
    code: "DK", 
    name: "Denmark", 
    hasStates: false,
    phoneCode: "+45",
    postalCodeFormat: "####",
    currency: "DKK"
  },
  { 
    code: "SE", 
    name: "Sweden", 
    hasStates: false,
    phoneCode: "+46",
    postalCodeFormat: "### ##",
    currency: "SEK"
  },
  { 
    code: "NO", 
    name: "Norway", 
    hasStates: false,
    phoneCode: "+47",
    postalCodeFormat: "####",
    currency: "NOK"
  },
  { 
    code: "FI", 
    name: "Finland", 
    hasStates: false,
    phoneCode: "+358",
    postalCodeFormat: "#####",
    currency: "EUR"
  },
  { 
    code: "IS", 
    name: "Iceland", 
    hasStates: false,
    phoneCode: "+354",
    postalCodeFormat: "###",
    currency: "ISK"
  },
  { 
    code: "IE", 
    name: "Ireland", 
    hasStates: false,
    phoneCode: "+353",
    postalCodeFormat: "A65 F4E2",
    currency: "EUR"
  },
  { 
    code: "PT", 
    name: "Portugal", 
    hasStates: false,
    phoneCode: "+351",
    postalCodeFormat: "####-###",
    currency: "EUR"
  },
  { 
    code: "GR", 
    name: "Greece", 
    hasStates: false,
    phoneCode: "+30",
    postalCodeFormat: "### ##",
    currency: "EUR"
  },
  { 
    code: "TR", 
    name: "Turkey", 
    hasStates: false,
    phoneCode: "+90",
    postalCodeFormat: "#####",
    currency: "TRY"
  },
  { 
    code: "IL", 
    name: "Israel", 
    hasStates: false,
    phoneCode: "+972",
    postalCodeFormat: "#####",
    currency: "ILS"
  },
  { 
    code: "JO", 
    name: "Jordan", 
    hasStates: false,
    phoneCode: "+962",
    postalCodeFormat: "#####",
    currency: "JOD"
  },
  { 
    code: "LB", 
    name: "Lebanon", 
    hasStates: false,
    phoneCode: "+961",
    postalCodeFormat: "#### ####",
    currency: "LBP"
  },
  { 
    code: "SY", 
    name: "Syria", 
    hasStates: false,
    phoneCode: "+963",
    postalCodeFormat: "#####",
    currency: "SYP"
  },
  { 
    code: "IQ", 
    name: "Iraq", 
    hasStates: false,
    phoneCode: "+964",
    postalCodeFormat: "#####",
    currency: "IQD"
  },
  { 
    code: "KW", 
    name: "Kuwait", 
    hasStates: false,
    phoneCode: "+965",
    postalCodeFormat: "#####",
    currency: "KWD"
  },
  { 
    code: "SA", 
    name: "Saudi Arabia", 
    hasStates: false,
    phoneCode: "+966",
    postalCodeFormat: "#####",
    currency: "SAR"
  },
  { 
    code: "AE", 
    name: "United Arab Emirates", 
    hasStates: false,
    phoneCode: "+971",
    postalCodeFormat: "#####",
    currency: "AED"
  },
  { 
    code: "QA", 
    name: "Qatar", 
    hasStates: false,
    phoneCode: "+974",
    postalCodeFormat: "#####",
    currency: "QAR"
  },
  { 
    code: "BH", 
    name: "Bahrain", 
    hasStates: false,
    phoneCode: "+973",
    postalCodeFormat: "### ###",
    currency: "BHD"
  },
  { 
    code: "OM", 
    name: "Oman", 
    hasStates: false,
    phoneCode: "+968",
    postalCodeFormat: "###",
    currency: "OMR"
  },
  { 
    code: "YE", 
    name: "Yemen", 
    hasStates: false,
    phoneCode: "+967",
    postalCodeFormat: "#####",
    currency: "YER"
  },
  { 
    code: "IR", 
    name: "Iran", 
    hasStates: false,
    phoneCode: "+98",
    postalCodeFormat: "#####-#####",
    currency: "IRR"
  },
  { 
    code: "PK", 
    name: "Pakistan", 
    hasStates: false,
    phoneCode: "+92",
    postalCodeFormat: "#####",
    currency: "PKR"
  },
  { 
    code: "BD", 
    name: "Bangladesh", 
    hasStates: false,
    phoneCode: "+880",
    postalCodeFormat: "####",
    currency: "BDT"
  },
  { 
    code: "LK", 
    name: "Sri Lanka", 
    hasStates: false,
    phoneCode: "+94",
    postalCodeFormat: "#####",
    currency: "LKR"
  },
  { 
    code: "NP", 
    name: "Nepal", 
    hasStates: false,
    phoneCode: "+977",
    postalCodeFormat: "#####",
    currency: "NPR"
  },
  { 
    code: "BT", 
    name: "Bhutan", 
    hasStates: false,
    phoneCode: "+975",
    postalCodeFormat: "#####",
    currency: "BTN"
  },
  { 
    code: "MM", 
    name: "Myanmar", 
    hasStates: false,
    phoneCode: "+95",
    postalCodeFormat: "#####",
    currency: "MMK"
  },
  { 
    code: "LA", 
    name: "Laos", 
    hasStates: false,
    phoneCode: "+856",
    postalCodeFormat: "#####",
    currency: "LAK"
  },
  { 
    code: "KH", 
    name: "Cambodia", 
    hasStates: false,
    phoneCode: "+855",
    postalCodeFormat: "#####",
    currency: "KHR"
  },
  { 
    code: "MN", 
    name: "Mongolia", 
    hasStates: false,
    phoneCode: "+976",
    postalCodeFormat: "#####",
    currency: "MNT"
  },
  { 
    code: "KP", 
    name: "North Korea", 
    hasStates: false,
    phoneCode: "+850",
    postalCodeFormat: "###-###",
    currency: "KPW"
  },
  { 
    code: "TW", 
    name: "Taiwan", 
    hasStates: false,
    phoneCode: "+886",
    postalCodeFormat: "###",
    currency: "TWD"
  },
  { 
    code: "HK", 
    name: "Hong Kong", 
    hasStates: false,
    phoneCode: "+852",
    postalCodeFormat: "#####",
    currency: "HKD"
  },
  { 
    code: "MO", 
    name: "Macau", 
    hasStates: false,
    phoneCode: "+853",
    postalCodeFormat: "####",
    currency: "MOP"
  },
  { 
    code: "PS", 
    name: "Palestine", 
    hasStates: false,
    phoneCode: "+970",
    postalCodeFormat: "#####",
    currency: "ILS"
  },
].sort((a, b) => a.name.localeCompare(b.name));

// US States
export const usStates = [
  { code: "AL", name: "Alabama" },
  { code: "AK", name: "Alaska" },
  { code: "AZ", name: "Arizona" },
  { code: "AR", name: "Arkansas" },
  { code: "CA", name: "California" },
  { code: "CO", name: "Colorado" },
  { code: "CT", name: "Connecticut" },
  { code: "DE", name: "Delaware" },
  { code: "FL", name: "Florida" },
  { code: "GA", name: "Georgia" },
  { code: "HI", name: "Hawaii" },
  { code: "ID", name: "Idaho" },
  { code: "IL", name: "Illinois" },
  { code: "IN", name: "Indiana" },
  { code: "IA", name: "Iowa" },
  { code: "KS", name: "Kansas" },
  { code: "KY", name: "Kentucky" },
  { code: "LA", name: "Louisiana" },
  { code: "ME", name: "Maine" },
  { code: "MD", name: "Maryland" },
  { code: "MA", name: "Massachusetts" },
  { code: "MI", name: "Michigan" },
  { code: "MN", name: "Minnesota" },
  { code: "MS", name: "Mississippi" },
  { code: "MO", name: "Missouri" },
  { code: "MT", name: "Montana" },
  { code: "NE", name: "Nebraska" },
  { code: "NV", name: "Nevada" },
  { code: "NH", name: "New Hampshire" },
  { code: "NJ", name: "New Jersey" },
  { code: "NM", name: "New Mexico" },
  { code: "NY", name: "New York" },
  { code: "NC", name: "North Carolina" },
  { code: "ND", name: "North Dakota" },
  { code: "OH", name: "Ohio" },
  { code: "OK", name: "Oklahoma" },
  { code: "OR", name: "Oregon" },
  { code: "PA", name: "Pennsylvania" },
  { code: "RI", name: "Rhode Island" },
  { code: "SC", name: "South Carolina" },
  { code: "SD", name: "South Dakota" },
  { code: "TN", name: "Tennessee" },
  { code: "TX", name: "Texas" },
  { code: "UT", name: "Utah" },
  { code: "VT", name: "Vermont" },
  { code: "VA", name: "Virginia" },
  { code: "WA", name: "Washington" },
  { code: "WV", name: "West Virginia" },
  { code: "WI", name: "Wisconsin" },
  { code: "WY", name: "Wyoming" },
  { code: "DC", name: "District of Columbia" },
];

// Canadian Provinces
export const canadianProvinces = [
  { code: "AB", name: "Alberta" },
  { code: "BC", name: "British Columbia" },
  { code: "MB", name: "Manitoba" },
  { code: "NB", name: "New Brunswick" },
  { code: "NL", name: "Newfoundland and Labrador" },
  { code: "NS", name: "Nova Scotia" },
  { code: "NT", name: "Northwest Territories" },
  { code: "NU", name: "Nunavut" },
  { code: "ON", name: "Ontario" },
  { code: "PE", name: "Prince Edward Island" },
  { code: "QC", name: "Quebec" },
  { code: "SK", name: "Saskatchewan" },
  { code: "YT", name: "Yukon" },
];

// Australian States
export const australianStates = [
  { code: "ACT", name: "Australian Capital Territory" },
  { code: "NSW", name: "New South Wales" },
  { code: "NT", name: "Northern Territory" },
  { code: "QLD", name: "Queensland" },
  { code: "SA", name: "South Australia" },
  { code: "TAS", name: "Tasmania" },
  { code: "VIC", name: "Victoria" },
  { code: "WA", name: "Western Australia" },
];

// German States
export const germanStates = [
  { code: "BW", name: "Baden-Württemberg" },
  { code: "BY", name: "Bavaria" },
  { code: "BE", name: "Berlin" },
  { code: "BB", name: "Brandenburg" },
  { code: "HB", name: "Bremen" },
  { code: "HH", name: "Hamburg" },
  { code: "HE", name: "Hesse" },
  { code: "MV", name: "Mecklenburg-Vorpommern" },
  { code: "NI", name: "Lower Saxony" },
  { code: "NW", name: "North Rhine-Westphalia" },
  { code: "RP", name: "Rhineland-Palatinate" },
  { code: "SL", name: "Saarland" },
  { code: "SN", name: "Saxony" },
  { code: "ST", name: "Saxony-Anhalt" },
  { code: "SH", name: "Schleswig-Holstein" },
  { code: "TH", name: "Thuringia" },
];

// Indian States
export const indianStates = [
  { code: "AN", name: "Andaman and Nicobar Islands" },
  { code: "AP", name: "Andhra Pradesh" },
  { code: "AR", name: "Arunachal Pradesh" },
  { code: "AS", name: "Assam" },
  { code: "BR", name: "Bihar" },
  { code: "CH", name: "Chandigarh" },
  { code: "CT", name: "Chhattisgarh" },
  { code: "DL", name: "Delhi" },
  { code: "GA", name: "Goa" },
  { code: "GJ", name: "Gujarat" },
  { code: "HR", name: "Haryana" },
  { code: "HP", name: "Himachal Pradesh" },
  { code: "JK", name: "Jammu and Kashmir" },
  { code: "JH", name: "Jharkhand" },
  { code: "KA", name: "Karnataka" },
  { code: "KL", name: "Kerala" },
  { code: "MP", name: "Madhya Pradesh" },
  { code: "MH", name: "Maharashtra" },
  { code: "MN", name: "Manipur" },
  { code: "ML", name: "Meghalaya" },
  { code: "MZ", name: "Mizoram" },
  { code: "NL", name: "Nagaland" },
  { code: "OR", name: "Odisha" },
  { code: "PY", name: "Puducherry" },
  { code: "PB", name: "Punjab" },
  { code: "RJ", name: "Rajasthan" },
  { code: "SK", name: "Sikkim" },
  { code: "TN", name: "Tamil Nadu" },
  { code: "TG", name: "Telangana" },
  { code: "TR", name: "Tripura" },
  { code: "UP", name: "Uttar Pradesh" },
  { code: "UT", name: "Uttarakhand" },
  { code: "WB", name: "West Bengal" },
];

// Chinese Provinces
export const chineseProvinces = [
  { code: "BJ", name: "Beijing" },
  { code: "TJ", name: "Tianjin" },
  { code: "HE", name: "Hebei" },
  { code: "SX", name: "Shanxi" },
  { code: "NM", name: "Inner Mongolia" },
  { code: "LN", name: "Liaoning" },
  { code: "JL", name: "Jilin" },
  { code: "HL", name: "Heilongjiang" },
  { code: "SH", name: "Shanghai" },
  { code: "JS", name: "Jiangsu" },
  { code: "ZJ", name: "Zhejiang" },
  { code: "AH", name: "Anhui" },
  { code: "FJ", name: "Fujian" },
  { code: "JX", name: "Jiangxi" },
  { code: "SD", name: "Shandong" },
  { code: "HA", name: "Henan" },
  { code: "HB", name: "Hubei" },
  { code: "HN", name: "Hunan" },
  { code: "GD", name: "Guangdong" },
  { code: "GX", name: "Guangxi" },
  { code: "HI", name: "Hainan" },
  { code: "CQ", name: "Chongqing" },
  { code: "SC", name: "Sichuan" },
  { code: "GZ", name: "Guizhou" },
  { code: "YN", name: "Yunnan" },
  { code: "XZ", name: "Tibet" },
  { code: "SN", name: "Shaanxi" },
  { code: "GS", name: "Gansu" },
  { code: "QH", name: "Qinghai" },
  { code: "NX", name: "Ningxia" },
  { code: "XJ", name: "Xinjiang" },
  { code: "TW", name: "Taiwan" },
  { code: "HK", name: "Hong Kong" },
  { code: "MO", name: "Macau" },
];

// Brazilian States
export const brazilianStates = [
  { code: "AC", name: "Acre" },
  { code: "AL", name: "Alagoas" },
  { code: "AP", name: "Amapá" },
  { code: "AM", name: "Amazonas" },
  { code: "BA", name: "Bahia" },
  { code: "CE", name: "Ceará" },
  { code: "DF", name: "Distrito Federal" },
  { code: "ES", name: "Espírito Santo" },
  { code: "GO", name: "Goiás" },
  { code: "MA", name: "Maranhão" },
  { code: "MT", name: "Mato Grosso" },
  { code: "MS", name: "Mato Grosso do Sul" },
  { code: "MG", name: "Minas Gerais" },
  { code: "PA", name: "Pará" },
  { code: "PB", name: "Paraíba" },
  { code: "PR", name: "Paraná" },
  { code: "PE", name: "Pernambuco" },
  { code: "PI", name: "Piauí" },
  { code: "RJ", name: "Rio de Janeiro" },
  { code: "RN", name: "Rio Grande do Norte" },
  { code: "RS", name: "Rio Grande do Sul" },
  { code: "RO", name: "Rondônia" },
  { code: "RR", name: "Roraima" },
  { code: "SC", name: "Santa Catarina" },
  { code: "SP", name: "São Paulo" },
  { code: "SE", name: "Sergipe" },
  { code: "TO", name: "Tocantins" },
];

// Mexican States
export const mexicanStates = [
  { code: "AGU", name: "Aguascalientes" },
  { code: "BCN", name: "Baja California" },
  { code: "BCS", name: "Baja California Sur" },
  { code: "CAM", name: "Campeche" },
  { code: "CHP", name: "Chiapas" },
  { code: "CHH", name: "Chihuahua" },
  { code: "COA", name: "Coahuila" },
  { code: "COL", name: "Colima" },
  { code: "CMX", name: "Mexico City" },
  { code: "DUR", name: "Durango" },
  { code: "GUA", name: "Guanajuato" },
  { code: "GRO", name: "Guerrero" },
  { code: "HID", name: "Hidalgo" },
  { code: "JAL", name: "Jalisco" },
  { code: "MEX", name: "Mexico" },
  { code: "MIC", name: "Michoacán" },
  { code: "MOR", name: "Morelos" },
  { code: "NAY", name: "Nayarit" },
  { code: "NLE", name: "Nuevo León" },
  { code: "OAX", name: "Oaxaca" },
  { code: "PUE", name: "Puebla" },
  { code: "QUE", name: "Querétaro" },
  { code: "ROO", name: "Quintana Roo" },
  { code: "SLP", name: "San Luis Potosí" },
  { code: "SIN", name: "Sinaloa" },
  { code: "SON", name: "Sonora" },
  { code: "TAB", name: "Tabasco" },
  { code: "TAM", name: "Tamaulipas" },
  { code: "TLA", name: "Tlaxcala" },
  { code: "VER", name: "Veracruz" },
  { code: "YUC", name: "Yucatán" },
  { code: "ZAC", name: "Zacatecas" },
];

// Get states for a specific country
export const getStatesForCountry = (countryCode) => {
  switch (countryCode) {
    case "US":
      return usStates;
    case "CA":
      return canadianProvinces;
    case "AU":
      return australianStates;
    case "DE":
      return germanStates;
    case "IN":
      return indianStates;
    case "CN":
      return chineseProvinces;
    case "BR":
      return brazilianStates;
    case "MX":
      return mexicanStates;
    default:
      return [];
  }
};

// Get country by code
export const getCountryByCode = (countryCode) => {
  return countries.find(country => country.code === countryCode);
};

// Validate postal code format
export const validatePostalCode = (postalCode, countryCode) => {
  const country = getCountryByCode(countryCode);
  if (!country || !country.postalCodeFormat) return true; // Skip validation if no format defined
  
  // Basic validation patterns (simplified)
  const patterns = {
    "US": /^\d{5}(-\d{4})?$/,
    "CA": /^[A-Za-z]\d[A-Za-z] \d[A-Za-z]\d$/,
    "GB": /^[A-Za-z]{1,2}\d[A-Za-z\d]? \d[A-Za-z]{2}$/,
    "DE": /^\d{5}$/,
    "FR": /^\d{5}$/,
    "IT": /^\d{5}$/,
    "ES": /^\d{5}$/,
    "AU": /^\d{4}$/,
    "IN": /^\d{6}$/,
    "CN": /^\d{6}$/,
    "JP": /^\d{3}-\d{4}$/,
    "KR": /^\d{3}-\d{3}$/,
    "BR": /^\d{5}-\d{3}$/,
    "MX": /^\d{5}$/,
  };
  
  const pattern = patterns[countryCode];
  return pattern ? pattern.test(postalCode) : true;
};

// Validate phone number format
export const validatePhoneNumber = (phoneNumber, countryCode) => {
  const country = getCountryByCode(countryCode);
  if (!country || !country.phoneCode) return true; // Skip validation if no phone code defined
  
  // Remove all non-digit characters for validation
  const digitsOnly = phoneNumber.replace(/\D/g, '');
  
  // Basic length validation (simplified)
  const minLengths = {
    "US": 10,
    "CA": 10,
    "GB": 10,
    "DE": 10,
    "FR": 10,
    "IT": 10,
    "ES": 9,
    "AU": 9,
    "IN": 10,
    "CN": 11,
    "JP": 10,
    "KR": 10,
    "BR": 10,
    "MX": 10,
  };
  
  const minLength = minLengths[countryCode];
  return minLength ? digitsOnly.length >= minLength : true;
};

// Sanitize input
export const sanitizeInput = (input) => {
  if (typeof input !== 'string') return input;
  return input
    .trim()
    .replace(/[<>]/g, '') // Remove potential HTML tags
    .replace(/[&]/g, '&amp;') // Escape ampersands
    .replace(/["]/g, '&quot;') // Escape quotes
    .replace(/[']/g, '&#x27;'); // Escape apostrophes
}; 