"use strict";

const T = (topic, q, rows, opts) => Object.assign({ topic, q, rows }, opts || {});

const TABLES = [
  T("Science", "Who discovered {0}?", [
    ["penicillin", "Alexander Fleming"], ["the smallpox vaccine", "Edward Jenner"], ["the polio vaccine", "Jonas Salk"],
    ["blood circulation", "William Harvey"], ["X-rays", "Wilhelm Roentgen"], ["the electron", "J.J. Thomson"],
    ["the proton", "Ernest Rutherford"], ["the neutron", "James Chadwick"], ["radioactivity", "Henri Becquerel"],
    ["radium", "Marie Curie"], ["the theory of relativity", "Albert Einstein"], ["the law of gravitation", "Isaac Newton"],
    ["the laws of planetary motion", "Johannes Kepler"], ["the heliocentric model", "Nicolaus Copernicus"],
    ["evolution by natural selection", "Charles Darwin"], ["the laws of inheritance", "Gregor Mendel"],
    ["the structure of DNA", "James Watson and Francis Crick"], ["the periodic table", "Dmitri Mendeleev"],
    ["dynamite", "Alfred Nobel"], ["the improved steam engine", "James Watt"], ["the telephone", "Alexander Graham Bell"],
    ["the electric bulb", "Thomas Edison"], ["the aeroplane", "the Wright brothers"], ["the television", "John Logie Baird"],
    ["the printing press", "Johannes Gutenberg"], ["bacteria", "Antonie van Leeuwenhoek"], ["oxygen", "Joseph Priestley"],
    ["hydrogen", "Henry Cavendish"], ["blood groups", "Karl Landsteiner"], ["insulin", "Frederick Banting and Charles Best"],
  ], { reverse: "{1} is credited with the discovery of which of the following?" }),

  T("Science", "What is the chemical formula of {0}?", [
    ["water", "H2O"], ["common salt", "NaCl"], ["baking soda", "NaHCO3"], ["washing soda", "Na2CO3.10H2O"],
    ["quick lime", "CaO"], ["slaked lime", "Ca(OH)2"], ["limestone", "CaCO3"], ["plaster of Paris", "CaSO4.1/2H2O"],
    ["gypsum", "CaSO4.2H2O"], ["bleaching powder", "Ca(OCl)Cl"], ["ammonia", "NH3"], ["carbon dioxide", "CO2"],
    ["carbon monoxide", "CO"], ["methane", "CH4"], ["ethane", "C2H6"], ["ethanol", "C2H5OH"],
    ["acetic acid", "CH3COOH"], ["sulphuric acid", "H2SO4"], ["nitric acid", "HNO3"], ["hydrochloric acid", "HCl"],
    ["phosphoric acid", "H3PO4"], ["sodium hydroxide", "NaOH"], ["potassium hydroxide", "KOH"], ["sodium nitrate", "NaNO3"],
    ["potassium nitrate", "KNO3"], ["copper sulphate", "CuSO4"], ["zinc sulphate", "ZnSO4"], ["ferrous sulphate", "FeSO4"],
    ["aluminium oxide", "Al2O3"], ["rust", "Fe2O3"], ["silicon dioxide", "SiO2"], ["hydrogen peroxide", "H2O2"],
    ["ozone", "O3"], ["glucose", "C6H12O6"], ["sucrose", "C12H22O11"], ["urea", "CO(NH2)2"],
    ["acetone", "CH3COCH3"], ["benzene", "C6H6"], ["toluene", "C7H8"], ["phenol", "C6H5OH"],
    ["glycerol", "C3H8O3"], ["citric acid", "C6H8O7"], ["lactic acid", "C3H6O3"], ["formic acid", "HCOOH"],
    ["potassium permanganate", "KMnO4"], ["sodium thiosulphate", "Na2S2O3"], ["barium sulphate", "BaSO4"],
  ], { reverse: "{1} is the chemical formula of which substance?" }),

  T("Science", "Deficiency of which vitamin causes {0}?", [
    ["night blindness", "Vitamin A"], ["beriberi", "Vitamin B1"], ["pellagra", "Vitamin B3"],
    ["pernicious anaemia", "Vitamin B12"], ["scurvy", "Vitamin C"], ["rickets", "Vitamin D"],
    ["infertility", "Vitamin E"], ["excessive bleeding", "Vitamin K"], ["cheilosis", "Vitamin B2"],
  ], { reverse: "Deficiency of {1} causes which disease?" }),

  T("Science", "Which pathogen causes {0}?", [
    ["malaria", "Plasmodium"], ["cholera", "Vibrio cholerae"], ["tuberculosis", "Mycobacterium tuberculosis"],
    ["typhoid", "Salmonella typhi"], ["AIDS", "HIV"], ["tetanus", "Clostridium tetani"],
    ["leprosy", "Mycobacterium leprae"], ["plague", "Yersinia pestis"], ["diphtheria", "Corynebacterium diphtheriae"],
    ["whooping cough", "Bordetella pertussis"], ["ringworm", "Fungus"], ["amoebic dysentery", "Entamoeba histolytica"],
    ["sleeping sickness", "Trypanosoma"], ["kala-azar", "Leishmania"], ["filariasis", "Wuchereria bancrofti"],
    ["dengue", "Dengue virus"], ["measles", "Measles virus"], ["chickenpox", "Varicella virus"],
    ["rabies", "Rabies virus"], ["hepatitis B", "Hepatitis B virus"],
  ], { reverse: "{1} causes which disease?" }),

  T("Science", "What is the SI unit of {0}?", [
    ["length", "metre"], ["mass", "kilogram"], ["time", "second"], ["electric current", "ampere"],
    ["temperature", "kelvin"], ["amount of substance", "mole"], ["luminous intensity", "candela"], ["force", "newton"],
    ["energy", "joule"], ["power", "watt"], ["pressure", "pascal"], ["frequency", "hertz"],
    ["electric charge", "coulomb"], ["electric potential", "volt"], ["resistance", "ohm"], ["conductance", "siemens"],
    ["capacitance", "farad"], ["inductance", "henry"], ["magnetic flux", "weber"], ["magnetic flux density", "tesla"],
    ["radioactivity", "becquerel"], ["absorbed radiation dose", "gray"], ["luminous flux", "lumen"], ["illuminance", "lux"],
    ["plane angle", "radian"], ["solid angle", "steradian"], ["acceleration", "metre per second squared"], ["area", "square metre"],
  ], { reverse: "The {1} is the SI unit of which quantity?" }),

  T("Science", "Which instrument is used to measure {0}?", [
    ["atmospheric pressure", "Barometer"], ["temperature", "Thermometer"], ["humidity", "Hygrometer"], ["wind speed", "Anemometer"],
    ["electric current", "Ammeter"], ["voltage", "Voltmeter"], ["speed", "Speedometer"], ["distance travelled", "Odometer"],
    ["earthquakes", "Seismograph"], ["blood pressure", "Sphygmomanometer"], ["the purity of milk", "Lactometer"],
    ["the density of liquids", "Hydrometer"], ["gas pressure", "Manometer"], ["very high temperatures", "Pyrometer"],
    ["altitude", "Altimeter"], ["hearing ability", "Audiometer"], ["ocean depth", "Fathometer"], ["heat changes", "Calorimeter"],
    ["engine speed", "Tachometer"], ["heart activity", "Electrocardiograph"], ["the spectrum of light", "Spectrometer"],
    ["ionising radiation", "Geiger counter"],
  ], { reverse: "The {1} is used to measure which of the following?" }),

  T("Science", "What is the study of {0} called?", [
    ["birds", "Ornithology"], ["insects", "Entomology"], ["plants", "Botany"], ["animals", "Zoology"],
    ["rocks", "Petrology"], ["earthquakes", "Seismology"], ["weather", "Meteorology"], ["the universe", "Cosmology"],
    ["stars", "Astronomy"], ["fungi", "Mycology"], ["bacteria", "Bacteriology"], ["viruses", "Virology"],
    ["cells", "Cytology"], ["tissues", "Histology"], ["genes", "Genetics"], ["fossils", "Palaeontology"],
    ["human culture", "Anthropology"], ["diseases", "Pathology"], ["the skin", "Dermatology"], ["the heart", "Cardiology"],
    ["the kidneys", "Nephrology"], ["bones", "Osteology"], ["blood", "Haematology"], ["the eyes", "Ophthalmology"],
    ["teeth", "Odontology"], ["old age", "Gerontology"], ["tumours", "Oncology"], ["the nervous system", "Neurology"],
    ["mental processes", "Psychology"], ["human society", "Sociology"],
  ], { reverse: "{1} is the study of which of the following?" }),

  T("Static GK", "Where is the headquarters of {0}?", [
    ["the United Nations", "New York"], ["the World Health Organization", "Geneva"], ["UNESCO", "Paris"],
    ["UNICEF", "New York"], ["the International Labour Organization", "Geneva"], ["the International Monetary Fund", "Washington, D.C."],
    ["the World Bank", "Washington, D.C."], ["the World Trade Organization", "Geneva"], ["the International Committee of the Red Cross", "Geneva"],
    ["Amnesty International", "London"], ["NATO", "Brussels"], ["the European Union", "Brussels"],
    ["OPEC", "Vienna"], ["the International Atomic Energy Agency", "Vienna"], ["INTERPOL", "Lyon"],
    ["SAARC", "Kathmandu"], ["ASEAN", "Jakarta"], ["the African Union", "Addis Ababa"],
    ["the Food and Agriculture Organization", "Rome"], ["the World Food Programme", "Rome"], ["ICAO", "Montreal"],
    ["the International Maritime Organization", "London"], ["the International Telecommunication Union", "Geneva"],
    ["WIPO", "Geneva"], ["the World Meteorological Organization", "Geneva"], ["UNHCR", "Geneva"],
    ["the United Nations Environment Programme", "Nairobi"], ["the World Economic Forum", "Geneva"],
    ["the Asian Development Bank", "Manila"], ["the New Development Bank", "Shanghai"], ["the Asian Infrastructure Investment Bank", "Beijing"],
    ["the Commonwealth Secretariat", "London"], ["FIFA", "Zurich"], ["the International Olympic Committee", "Lausanne"],
    ["the International Cricket Council", "Dubai"], ["the Board of Control for Cricket in India", "Mumbai"],
    ["the Reserve Bank of India", "Mumbai"], ["the Securities and Exchange Board of India", "Mumbai"],
    ["ISRO", "Bengaluru"], ["DRDO", "New Delhi"], ["CSIR", "New Delhi"],
    ["NABARD", "Mumbai"], ["the State Bank of India", "Mumbai"],
  ], { reverse: "Which organisation has its headquarters in {1}?" }),

  T("Economy", "In which year was {0} launched?", [
    ["MGNREGA", "2005"], ["the National Rural Health Mission", "2005"], ["Sarva Shiksha Abhiyan", "2001"],
    ["the Mid-Day Meal Scheme", "1995"], ["the Pradhan Mantri Jan Dhan Yojana", "2014"], ["Swachh Bharat Abhiyan", "2014"],
    ["Make in India", "2014"], ["Digital India", "2015"], ["Skill India", "2015"],
    ["Beti Bachao Beti Padhao", "2015"], ["the Pradhan Mantri Ujjwala Yojana", "2016"], ["the Pradhan Mantri Awas Yojana (Gramin)", "2016"],
    ["Ayushman Bharat", "2018"], ["the Pradhan Mantri Kisan Samman Nidhi", "2019"], ["the Jal Jeevan Mission", "2019"],
    ["Atmanirbhar Bharat", "2020"], ["the PM Gati Shakti plan", "2021"], ["the National Education Policy", "2020"],
    ["Startup India", "2016"], ["Stand Up India", "2016"], ["the Pradhan Mantri Mudra Yojana", "2015"],
    ["the Soil Health Card Scheme", "2015"], ["Saubhagya", "2017"], ["the Pradhan Mantri Fasal Bima Yojana", "2016"],
    ["the Atal Pension Yojana", "2015"], ["the National Food Security Act", "2013"], ["the Right to Information Act", "2005"],
    ["POSHAN Abhiyaan", "2018"],
  ]),

  T("Static GK", "{0} is given in which field?", [
    ["the Jnanpith Award", "literature"], ["the Sahitya Akademi Award", "literature"], ["the Dadasaheb Phalke Award", "cinema"],
    ["the Arjuna Award", "sports"], ["the Dronacharya Award", "coaching"], ["the Major Dhyan Chand Khel Ratna Award", "sports"],
    ["the Padma Shri", "any field of human endeavour"], ["the Param Vir Chakra", "military bravery"], ["the Ashoka Chakra", "civilian bravery"],
    ["the Bharat Ratna", "any field of human endeavour"], ["the Sangeet Natak Akademi Award", "performing arts"],
    ["the National Film Award", "cinema"], ["the Saraswati Samman", "literature"], ["the Kalidas Samman", "classical arts"],
    ["the Tagore Award", "cultural harmony"], ["the Gandhi Peace Prize", "peace"], ["the Shanti Swarup Bhatnagar Prize", "science"],
  ]),

  T("Sports", "{0} is associated with which sport?", [
    ["the Ranji Trophy", "Cricket"], ["the Duleep Trophy", "Cricket"], ["the Irani Cup", "Cricket"],
    ["the Vijay Hazare Trophy", "Cricket"], ["the Deodhar Trophy", "Cricket"], ["the Santosh Trophy", "Football"],
    ["the Durand Cup", "Football"], ["the Federation Cup", "Football"], ["the Agha Khan Cup", "Hockey"],
    ["the Beighton Cup", "Hockey"], ["the Dhyan Chand Trophy", "Hockey"], ["the Sultan Azlan Shah Cup", "Hockey"],
    ["the Thomas Cup", "Badminton"], ["the Uber Cup", "Badminton"], ["the Sudirman Cup", "Badminton"],
    ["the Davis Cup", "Tennis"], ["Wimbledon", "Tennis"], ["the Ryder Cup", "Golf"],
    ["the Walker Cup", "Golf"], ["the Nehru Trophy", "Boat racing"],
  ], { reverse: "{1} is associated with which trophy or tournament?" }),

  T("Static GK", "What is the full form of {0}?", [
    ["UN", "United Nations"], ["UNESCO", "United Nations Educational, Scientific and Cultural Organization"],
    ["UNICEF", "United Nations International Children's Emergency Fund"], ["WHO", "World Health Organization"],
    ["IMF", "International Monetary Fund"], ["WTO", "World Trade Organization"], ["NATO", "North Atlantic Treaty Organization"],
    ["SAARC", "South Asian Association for Regional Cooperation"], ["ASEAN", "Association of Southeast Asian Nations"],
    ["INTERPOL", "International Criminal Police Organization"], ["ISRO", "Indian Space Research Organisation"],
    ["DRDO", "Defence Research and Development Organisation"], ["BARC", "Bhabha Atomic Research Centre"],
    ["CBI", "Central Bureau of Investigation"], ["RBI", "Reserve Bank of India"], ["SEBI", "Securities and Exchange Board of India"],
    ["NABARD", "National Bank for Agriculture and Rural Development"], ["GST", "Goods and Services Tax"],
    ["VAT", "Value Added Tax"], ["GDP", "Gross Domestic Product"], ["NNP", "Net National Product"],
    ["CPI", "Consumer Price Index"], ["WPI", "Wholesale Price Index"], ["FDI", "Foreign Direct Investment"],
    ["IPO", "Initial Public Offering"], ["NPA", "Non-Performing Asset"], ["EMI", "Equated Monthly Instalment"],
    ["ATM", "Automated Teller Machine"], ["CCTV", "Closed-Circuit Television"], ["CPU", "Central Processing Unit"],
    ["RAM", "Random Access Memory"], ["ROM", "Read Only Memory"], ["USB", "Universal Serial Bus"],
    ["HTML", "HyperText Markup Language"], ["HTTP", "HyperText Transfer Protocol"], ["URL", "Uniform Resource Locator"],
    ["LAN", "Local Area Network"], ["WAN", "Wide Area Network"], ["BIOS", "Basic Input Output System"],
    ["PDF", "Portable Document Format"], ["GPS", "Global Positioning System"], ["SMS", "Short Message Service"],
    ["SIM", "Subscriber Identity Module"], ["UPI", "Unified Payments Interface"], ["NEFT", "National Electronic Funds Transfer"],
    ["RTGS", "Real Time Gross Settlement"], ["IFSC", "Indian Financial System Code"], ["KYC", "Know Your Customer"],
    ["PAN", "Permanent Account Number"], ["TDS", "Tax Deducted at Source"],
  ], { reverse: "Which abbreviation stands for {1}?" }),

  T("Economy", "What does '{0}' mean in banking?", [
    ["repo rate", "the rate at which the RBI lends money to commercial banks"], ["reverse repo rate", "the rate at which the RBI borrows money from banks"],
    ["CRR", "the share of deposits that banks must keep with the RBI"], ["SLR", "the share of deposits banks must keep in liquid assets"],
    ["NPA", "a loan on which the borrower has stopped paying interest or principal"], ["EMI", "a fixed payment made every month to repay a loan"],
    ["CASA", "current account and savings account deposits"], ["liquidity", "the ease with which assets can be converted into cash"],
    ["base rate", "the minimum rate below which a bank cannot lend"], ["MCLR", "the marginal cost of funds based lending rate"],
    ["moratorium", "a period during which loan repayment is temporarily suspended"], ["amalgamation", "the merger of two or more banks"],
    ["demand deposit", "a deposit repayable on demand"], ["time deposit", "a deposit kept for a fixed period"],
    ["priority sector lending", "mandatory lending to agriculture, small industry and weaker sections"],
    ["bancassurance", "the sale of insurance products through banks"], ["forgery", "the act of making a false document"],
    ["garnishee order", "a court order directing a bank to freeze an account"], ["lien", "the right to retain property until a debt is paid"],
    ["solvency", "the ability to pay all debts"], ["underwriting", "accepting the risk of a loan or issue for a fee"],
    ["NEFT", "an electronic system for transferring funds in batches"], ["RTGS", "an electronic system for transferring large sums in real time"],
    ["mutual fund", "a pool of money invested by many people in securities"], ["demat account", "an account that holds shares in electronic form"],
  ], { reverse: "Which banking term means '{1}'?" }),

  T("Economy", "What is the meaning of '{0}' in economics?", [
    ["inflation", "a sustained rise in the general price level"], ["deflation", "a sustained fall in the general price level"],
    ["disinflation", "a fall in the rate of inflation"], ["stagflation", "high inflation together with stagnant growth"],
    ["recession", "a period of declining economic activity"], ["depression", "a severe and prolonged recession"],
    ["fiscal policy", "the government's use of taxation and spending"], ["monetary policy", "the central bank's control of money supply and interest rates"],
    ["fiscal deficit", "the gap between total expenditure and total receipts excluding borrowings"],
    ["revenue deficit", "the gap between revenue expenditure and revenue receipts"],
    ["primary deficit", "the fiscal deficit minus interest payments"],
    ["GDP", "the market value of all final goods and services produced in a country"],
    ["GNP", "GDP plus net income from abroad"], ["per capita income", "national income divided by population"],
    ["purchasing power parity", "an exchange rate that equalises the price of a basket of goods"],
    ["monopoly", "a market with a single seller"], ["oligopoly", "a market with a few large sellers"],
    ["perfect competition", "a market with many sellers of an identical product"], ["subsidy", "financial help given by the government to lower prices"],
    ["tariff", "a tax on imported goods"], ["devaluation", "a deliberate fall in the value of a currency"],
    ["balance of trade", "the difference between exports and imports of goods"], ["balance of payments", "the record of all economic transactions with the rest of the world"],
    ["elasticity of demand", "the responsiveness of demand to a change in price"],
  ], { reverse: "Which economic term means '{1}'?" }),

  T("Science", "Which organ produces {0}?", [
    ["insulin", "Pancreas"], ["bile", "Liver"], ["urine", "Kidneys"], ["red blood cells", "Bone marrow"],
    ["hydrochloric acid", "Stomach"], ["sweat", "Skin"], ["tears", "Lacrimal glands"], ["hormones", "Endocrine glands"],
    ["saliva", "Salivary glands"],
  ], { reverse: "The {1} produces which of the following?" }),

  T("Science", "Who gave the {0}?", [
    ["laws of motion", "Isaac Newton"], ["law of gravitation", "Isaac Newton"], ["Ohm's law", "Georg Ohm"],
    ["Boyle's law", "Robert Boyle"], ["Charles's law", "Jacques Charles"], ["Hooke's law", "Robert Hooke"],
    ["Archimedes' principle", "Archimedes"], ["Pascal's law", "Blaise Pascal"], ["Faraday's law", "Michael Faraday"],
    ["Ampere's law", "Andre-Marie Ampere"], ["Coulomb's law", "Charles-Augustin de Coulomb"],
    ["laws of planetary motion", "Johannes Kepler"], ["Bernoulli's principle", "Daniel Bernoulli"],
    ["law of conservation of energy", "Julius von Mayer"], ["Doppler effect", "Christian Doppler"],
    ["uncertainty principle", "Werner Heisenberg"], ["exclusion principle", "Wolfgang Pauli"], ["Snell's law", "Willebrord Snellius"],
  ]),

  T("History", "Who built {0}?", [
    ["the Taj Mahal", "Shah Jahan"], ["the Red Fort of Delhi", "Shah Jahan"], ["the Jama Masjid of Delhi", "Shah Jahan"],
    ["the Moti Masjid of Agra", "Shah Jahan"], ["Fatehpur Sikri", "Akbar"], ["the Buland Darwaza", "Akbar"],
    ["the Panch Mahal", "Akbar"], ["Itmad-ud-Daulah's Tomb", "Nur Jahan"], ["Bibi ka Maqbara", "Aurangzeb"],
    ["the Badshahi Mosque", "Aurangzeb"], ["the Shalimar Gardens of Lahore", "Shah Jahan"],
  ], { reverse: "Which of the following was built by {1}?" }),

  T("Polity", "What is the parliament of {0} called?", [
    ["India", "Parliament"], ["the United Kingdom", "Parliament"], ["the United States", "Congress"], ["Russia", "Federal Assembly"],
    ["Japan", "Diet"], ["China", "National People's Congress"], ["France", "Parliament"], ["Germany", "Bundestag"],
    ["Italy", "Parliament"], ["Spain", "Cortes Generales"], ["Canada", "Parliament"], ["Israel", "Knesset"],
    ["South Africa", "Parliament"], ["Brazil", "National Congress"], ["Switzerland", "Federal Assembly"],
    ["Nepal", "Federal Parliament"], ["Bangladesh", "Jatiya Sangsad"], ["Pakistan", "Majlis-e-Shura"],
    ["Sri Lanka", "Parliament"],
  ], { reverse: "The {1} is the parliament of which country?" }),

  T("History", "Who founded {0}?", [
    ["Young India", "Mahatma Gandhi"], ["Harijan", "Mahatma Gandhi"], ["Kesari", "Bal Gangadhar Tilak"],
    ["Maratha", "Bal Gangadhar Tilak"], ["The Bengali", "Surendranath Banerjee"], ["Amrita Bazar Patrika", "Sisir Kumar Ghosh"],
    ["The Tribune", "Dyal Singh Majithia"], ["The Hindu", "G. Subramania Iyer"], ["Voice of India", "Dadabhai Naoroji"],
  ], { reverse: "{1} founded which newspaper?" }),

  T("Science", "In which year was {0} launched?", [
    ["Chandrayaan-1", "2008"], ["Chandrayaan-2", "2019"], ["Chandrayaan-3", "2023"],
    ["Mangalyaan", "2013"], ["Aditya-L1", "2023"], ["AstroSat", "2015"],
    ["the first flight of PSLV", "1993"], ["the first flight of GSLV", "2001"], ["INSAT-1A", "1982"],
    ["the Rohini satellite", "1980"], ["Aryabhata", "1975"], ["Cartosat-1", "2005"],
    ["RISAT-1", "2012"],
  ]),

  T("Static GK", "Where is the headquarters of {0} Railway Zone?", [
    ["Northern", "New Delhi"], ["Western", "Mumbai"], ["Central", "Mumbai"], ["Southern", "Chennai"],
    ["Eastern", "Kolkata"], ["South Eastern", "Kolkata"], ["South Central", "Secunderabad"], ["North Eastern", "Gorakhpur"],
    ["Northeast Frontier", "Maligaon"], ["East Coast", "Bhubaneswar"], ["West Central", "Jabalpur"], ["North Central", "Prayagraj"],
    ["South Western", "Hubballi"], ["East Central", "Hajipur"], ["North Western", "Jaipur"], ["South East Central", "Bilaspur"],
    ["Metro", "Kolkata"],
  ]),

  T("Science", "In which state is the {0} nuclear power plant located?", [
    ["Tarapur", "Maharashtra"], ["Rawatbhata", "Rajasthan"], ["Kalpakkam", "Tamil Nadu"], ["Koodankulam", "Tamil Nadu"],
    ["Narora", "Uttar Pradesh"], ["Kakrapar", "Gujarat"], ["Kaiga", "Karnataka"],
  ], { reverse: "The {1} nuclear power plant is located in which state?" }),

  T("Science", "What is {0}?", [
    ["Prithvi", "a surface-to-surface missile"], ["Agni", "a ballistic missile"], ["BrahMos", "a supersonic cruise missile"],
    ["Akash", "a surface-to-air missile"], ["Nag", "an anti-tank missile"], ["Trishul", "a surface-to-air missile"],
    ["Astra", "an air-to-air missile"], ["Tejas", "a fighter aircraft"], ["Arjun", "a main battle tank"],
    ["INS Arihant", "a nuclear-powered submarine"], ["INS Vikrant", "an aircraft carrier"],
  ]),

  T("Static GK", "The {0} tribe is mainly found in which state?", [
    ["Bhil", "Rajasthan"], ["Gond", "Madhya Pradesh"], ["Santhal", "Jharkhand"], ["Toda", "Tamil Nadu"],
    ["Naga", "Nagaland"], ["Khasi", "Meghalaya"], ["Mizo", "Mizoram"], ["Bodo", "Assam"],
    ["Warli", "Maharashtra"], ["Chenchu", "Andhra Pradesh"], ["Jarawa", "Andaman and Nicobar Islands"], ["Onge", "Andaman and Nicobar Islands"],
    ["Bakarwal", "Jammu and Kashmir"], ["Gaddi", "Himachal Pradesh"],
  ], { reverse: "The {1} tribe is mainly found in which state?" }),

  T("Geography", "Which city is situated on the bank of the {0}?", [
    ["Yamuna", "Agra"], ["Ganga", "Patna"], ["Godavari", "Nashik"], ["Musi", "Hyderabad"],
    ["Sabarmati", "Ahmedabad"], ["Tapti", "Surat"], ["Hooghly", "Kolkata"], ["Mahanadi", "Cuttack"],
    ["Krishna", "Vijayawada"], ["Chambal", "Kota"], ["Narmada", "Jabalpur"], ["Sutlej", "Ludhiana"],
    ["Jhelum", "Srinagar"], ["Brahmaputra", "Guwahati"],     ["Saryu", "Ayodhya"],
  ], { reverse: "Which city is situated on the bank of the {1} river?" }),

  T("Geography", "The {0} dam is built on which river?", [
    ["Bhakra", "Sutlej"], ["Hirakud", "Mahanadi"], ["Sardar Sarovar", "Narmada"], ["Nagarjuna Sagar", "Krishna"],
    ["Tehri", "Bhagirathi"], ["Rihand", "Rihand"], ["Mettur", "Kaveri"], ["Tungabhadra", "Tungabhadra"],
    ["Farakka", "Ganga"], ["Idukki", "Periyar"], ["Koyna", "Koyna"],     ["Damodar Valley", "Damodar"],
  ], { reverse: "Which dam is built on the {1} river?" }),
];

module.exports = { TABLES };
