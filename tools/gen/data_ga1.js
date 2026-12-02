"use strict";

// Fact tables: rows are [prompt subject, answer]. {0} and {1} in templates.
const T = (topic, q, rows, opts) => Object.assign({ topic, q, rows }, opts || {});

const TABLES = [
  T("Geography", "What is the capital of {0}?", [
    ["Afghanistan", "Kabul"], ["Argentina", "Buenos Aires"], ["Australia", "Canberra"], ["Austria", "Vienna"],
    ["Bangladesh", "Dhaka"], ["Belgium", "Brussels"], ["Bhutan", "Thimphu"], ["Brazil", "Brasilia"],
    ["Canada", "Ottawa"], ["China", "Beijing"], ["Cuba", "Havana"], ["Denmark", "Copenhagen"],
    ["Egypt", "Cairo"], ["France", "Paris"], ["Germany", "Berlin"], ["Greece", "Athens"],
    ["Hungary", "Budapest"], ["Indonesia", "Jakarta"], ["Iran", "Tehran"], ["Iraq", "Baghdad"],
    ["Ireland", "Dublin"], ["Italy", "Rome"], ["Japan", "Tokyo"], ["Kazakhstan", "Astana"],
    ["Kenya", "Nairobi"], ["Malaysia", "Kuala Lumpur"], ["Maldives", "Male"], ["Mongolia", "Ulaanbaatar"],
    ["Myanmar", "Naypyidaw"], ["Nepal", "Kathmandu"], ["Netherlands", "Amsterdam"], ["New Zealand", "Wellington"],
    ["Nigeria", "Abuja"], ["North Korea", "Pyongyang"], ["Norway", "Oslo"], ["Pakistan", "Islamabad"],
    ["Poland", "Warsaw"], ["Portugal", "Lisbon"], ["Qatar", "Doha"], ["Russia", "Moscow"],
    ["Saudi Arabia", "Riyadh"], ["South Africa", "Pretoria"], ["South Korea", "Seoul"], ["Spain", "Madrid"],
    ["Sri Lanka", "Sri Jayawardenepura Kotte"], ["Sweden", "Stockholm"], ["Switzerland", "Bern"], ["Thailand", "Bangkok"],
    ["Turkey", "Ankara"], ["United Arab Emirates", "Abu Dhabi"], ["United Kingdom", "London"], ["United States", "Washington, D.C."],
    ["Vietnam", "Hanoi"], ["Zimbabwe", "Harare"], ["Ethiopia", "Addis Ababa"], ["Ghana", "Accra"],
    ["Algeria", "Algiers"], ["Angola", "Luanda"], ["Chile", "Santiago"], ["Colombia", "Bogota"],
    ["Peru", "Lima"], ["Venezuela", "Caracas"], ["Ukraine", "Kyiv"], ["Romania", "Bucharest"],
    ["Bulgaria", "Sofia"], ["Finland", "Helsinki"], ["Iceland", "Reykjavik"], ["Jordan", "Amman"],
    ["Lebanon", "Beirut"], ["Mauritius", "Port Louis"], ["Tanzania", "Dodoma"], ["Oman", "Muscat"],
  ], { reverse: "{1} is the capital of which country?" }),

  T("Geography", "What is the currency of {0}?", [
    ["Japan", "Yen"], ["India", "Rupee"], ["United States", "Dollar"], ["United Kingdom", "Pound Sterling"],
    ["China", "Yuan"], ["Russia", "Ruble"], ["South Korea", "Won"], ["Thailand", "Baht"],
    ["Bangladesh", "Taka"], ["Pakistan", "Rupee"], ["Sri Lanka", "Rupee"], ["Nepal", "Rupee"],
    ["Bhutan", "Ngultrum"], ["Myanmar", "Kyat"], ["Malaysia", "Ringgit"], ["Indonesia", "Rupiah"],
    ["Philippines", "Peso"], ["Vietnam", "Dong"], ["Iran", "Rial"], ["Saudi Arabia", "Riyal"],
    ["United Arab Emirates", "Dirham"], ["Kuwait", "Dinar"], ["Iraq", "Dinar"], ["Israel", "Shekel"],
    ["Turkey", "Lira"], ["Egypt", "Egyptian Pound"], ["South Africa", "Rand"], ["Nigeria", "Naira"],
    ["Kenya", "Shilling"], ["Ethiopia", "Birr"], ["Ghana", "Cedi"], ["Brazil", "Real"],
    ["Argentina", "Peso"], ["Chile", "Peso"], ["Mexico", "Peso"], ["Canada", "Dollar"],
    ["Australia", "Dollar"], ["Sweden", "Krona"], ["Norway", "Krone"], ["Denmark", "Krone"],
    ["Switzerland", "Franc"], ["Poland", "Zloty"], ["Ukraine", "Hryvnia"], ["Mongolia", "Tugrik"],
    ["Qatar", "Riyal"], ["Oman", "Rial"],
  ], { reverse: "{1} is the currency of which country?" }),

  T("Geography", "What is the capital of the Indian state of {0}?", [
    ["Andhra Pradesh", "Amaravati"], ["Arunachal Pradesh", "Itanagar"], ["Assam", "Dispur"], ["Bihar", "Patna"],
    ["Chhattisgarh", "Raipur"], ["Goa", "Panaji"], ["Gujarat", "Gandhinagar"], ["Haryana", "Chandigarh"],
    ["Himachal Pradesh", "Shimla"], ["Jharkhand", "Ranchi"], ["Karnataka", "Bengaluru"], ["Kerala", "Thiruvananthapuram"],
    ["Madhya Pradesh", "Bhopal"], ["Maharashtra", "Mumbai"], ["Manipur", "Imphal"], ["Meghalaya", "Shillong"],
    ["Mizoram", "Aizawl"], ["Nagaland", "Kohima"], ["Odisha", "Bhubaneswar"], ["Punjab", "Chandigarh"],
    ["Rajasthan", "Jaipur"], ["Sikkim", "Gangtok"], ["Tamil Nadu", "Chennai"], ["Telangana", "Hyderabad"],
    ["Tripura", "Agartala"], ["Uttar Pradesh", "Lucknow"], ["Uttarakhand", "Dehradun"], ["West Bengal", "Kolkata"],
  ], { reverse: "{1} is the capital of which Indian state?" }),

  T("Geography", "In which state is {0} National Park located?", [
    ["Kaziranga", "Assam"], ["Manas", "Assam"], ["Dibru-Saikhowa", "Assam"], ["Gir", "Gujarat"],
    ["Sundarbans", "West Bengal"], ["Ranthambore", "Rajasthan"], ["Sariska", "Rajasthan"], ["Keoladeo", "Rajasthan"],
    ["Desert National", "Rajasthan"], ["Bandipur", "Karnataka"], ["Nagarhole", "Karnataka"], ["Bannerghatta", "Karnataka"],
    ["Periyar", "Kerala"], ["Eravikulam", "Kerala"], ["Silent Valley", "Kerala"], ["Mudumalai", "Tamil Nadu"],
    ["Guindy", "Tamil Nadu"], ["Mukurthi", "Tamil Nadu"], ["Bandhavgarh", "Madhya Pradesh"], ["Kanha", "Madhya Pradesh"],
    ["Satpura", "Madhya Pradesh"], ["Pench", "Madhya Pradesh"], ["Panna", "Madhya Pradesh"], ["Jim Corbett", "Uttarakhand"],
    ["Valley of Flowers", "Uttarakhand"], ["Nanda Devi", "Uttarakhand"], ["Rajaji", "Uttarakhand"], ["Dudhwa", "Uttar Pradesh"],
    ["Keibul Lamjao", "Manipur"], ["Simlipal", "Odisha"], ["Bhitarkanika", "Odisha"], ["Namdapha", "Arunachal Pradesh"],
    ["Nokrek", "Meghalaya"], ["Balphakram", "Meghalaya"], ["Kanchenjunga", "Sikkim"], ["Great Himalayan", "Himachal Pradesh"],
    ["Pin Valley", "Himachal Pradesh"], ["Hazaribagh", "Jharkhand"], ["Betla", "Jharkhand"], ["Marine National", "Gujarat"],
    ["Anamalai", "Tamil Nadu"],
  ], { reverse: "Which national park is located in {1}?" }),

  T("Art and Culture", "{0} is a dance form of which state?", [
    ["Bharatanatyam", "Tamil Nadu"], ["Kathak", "Uttar Pradesh"], ["Kathakali", "Kerala"], ["Mohiniyattam", "Kerala"],
    ["Kuchipudi", "Andhra Pradesh"], ["Odissi", "Odisha"], ["Manipuri", "Manipur"], ["Sattriya", "Assam"],
    ["Bihu", "Assam"], ["Garba", "Gujarat"], ["Dandiya Raas", "Gujarat"], ["Bhangra", "Punjab"],
    ["Giddha", "Punjab"], ["Ghoomar", "Rajasthan"], ["Bhavai", "Rajasthan"], ["Lavani", "Maharashtra"],
    ["Tamasha", "Maharashtra"], ["Yakshagana", "Karnataka"], ["Jhumair", "Jharkhand"], ["Sambalpuri", "Odisha"],
    ["Bidesia", "Bihar"], ["Nautanki", "Uttar Pradesh"], ["Chholiya", "Uttarakhand"], ["Therukoothu", "Tamil Nadu"],
    ["Padayani", "Kerala"],
  ], { reverse: "Which dance form belongs to {1}?" }),

  T("Art and Culture", "{0} is mainly celebrated in which state?", [
    ["Onam", "Kerala"], ["Pongal", "Tamil Nadu"], ["Baisakhi", "Punjab"], ["Bihu", "Assam"],
    ["Hornbill Festival", "Nagaland"], ["Gudi Padwa", "Maharashtra"], ["Rath Yatra", "Odisha"], ["Durga Puja", "West Bengal"],
    ["Lathmar Holi", "Uttar Pradesh"], ["Hemis Festival", "Ladakh"], ["Chapchar Kut", "Mizoram"], ["Wangala Festival", "Meghalaya"],
    ["Cheiraoba", "Manipur"], ["Nuakhai", "Odisha"], ["Uttarayan", "Gujarat"], ["Gangaur", "Rajasthan"],
    ["Phool Dei", "Uttarakhand"], ["Bhagoria", "Madhya Pradesh"], ["Samakka Saralamma Jatara", "Telangana"], ["Losar", "Ladakh"],
  ], { reverse: "Which festival is mainly celebrated in {1}?" }),

  T("Art and Culture", "Who wrote '{0}'?", [
    ["Gitanjali", "Rabindranath Tagore"], ["Gora", "Rabindranath Tagore"], ["Chokher Bali", "Rabindranath Tagore"],
    ["Discovery of India", "Jawaharlal Nehru"], ["Glimpses of World History", "Jawaharlal Nehru"],
    ["Wings of Fire", "A.P.J. Abdul Kalam"], ["Ignited Minds", "A.P.J. Abdul Kalam"], ["India 2020", "A.P.J. Abdul Kalam"],
    ["My Experiments with Truth", "Mahatma Gandhi"], ["Hind Swaraj", "Mahatma Gandhi"],
    ["Godan", "Munshi Premchand"], ["Gaban", "Munshi Premchand"], ["Nirmala", "Munshi Premchand"],
    ["Chandrakanta", "Devaki Nandan Khatri"], ["Raag Darbari", "Shrilal Shukla"], ["Malgudi Days", "R.K. Narayan"],
    ["Swami and Friends", "R.K. Narayan"], ["The Guide", "R.K. Narayan"], ["Train to Pakistan", "Khushwant Singh"],
    ["Midnight's Children", "Salman Rushdie"], ["The God of Small Things", "Arundhati Roy"], ["The White Tiger", "Aravind Adiga"],
    ["The Inheritance of Loss", "Kiran Desai"], ["Coolie", "Mulk Raj Anand"], ["Untouchable", "Mulk Raj Anand"],
    ["Anandamath", "Bankim Chandra Chatterjee"], ["Kapalkundala", "Bankim Chandra Chatterjee"], ["Durgeshnandini", "Bankim Chandra Chatterjee"],
    ["Devdas", "Sarat Chandra Chattopadhyay"], ["Pather Panchali", "Bibhutibhushan Bandyopadhyay"],
    ["Rajatarangini", "Kalhana"], ["Arthashastra", "Chanakya"], ["Abhijnanashakuntalam", "Kalidasa"], ["Meghaduta", "Kalidasa"],
    ["Ramcharitmanas", "Tulsidas"], ["Padmavat", "Malik Muhammad Jayasi"], ["Prithviraj Raso", "Chand Bardai"],
    ["Kamasutra", "Vatsyayana"], ["Panchatantra", "Vishnu Sharma"], ["Ain-i-Akbari", "Abul Fazl"],
    ["Akbarnama", "Abul Fazl"], ["Baburnama", "Babur"], ["Humayun-nama", "Gulbadan Begum"], ["Tuzuk-i-Jahangiri", "Jahangir"],
    ["Shahnameh", "Firdausi"], ["Gulistan", "Saadi"], ["Rubaiyat", "Omar Khayyam"], ["The Prince", "Niccolo Machiavelli"],
    ["Das Kapital", "Karl Marx"], ["The Wealth of Nations", "Adam Smith"], ["The Republic", "Plato"],
    ["Politics", "Aristotle"], ["The Social Contract", "Jean-Jacques Rousseau"], ["Leviathan", "Thomas Hobbes"],
    ["Utopia", "Thomas More"], ["Mein Kampf", "Adolf Hitler"], ["The Old Man and the Sea", "Ernest Hemingway"],
  ], { reverse: "Which book was written by {1}?" }),

  T("Polity", "Which Article of the Constitution deals with {0}?", [
    ["the right to equality", "Article 14"], ["prohibition of discrimination", "Article 15"],
    ["equality of opportunity in public employment", "Article 16"], ["abolition of untouchability", "Article 17"],
    ["abolition of titles", "Article 18"], ["freedom of speech and expression", "Article 19"],
    ["protection of life and personal liberty", "Article 21"], ["the right to education", "Article 21A"],
    ["protection against arrest and detention", "Article 22"], ["prohibition of human trafficking", "Article 23"],
    ["prohibition of child labour", "Article 24"], ["freedom of religion", "Article 25"],
    ["freedom to manage religious affairs", "Article 26"], ["protection of minority interests", "Article 29"],
    ["rights of minorities to establish institutions", "Article 30"], ["the right to constitutional remedies", "Article 32"],
    ["organisation of panchayats", "Article 40"], ["a uniform civil code", "Article 44"],
    ["early childhood care and education", "Article 45"], ["promotion of interests of Scheduled Castes and Tribes", "Article 46"],
    ["prohibition of intoxicating drinks", "Article 47"], ["protection of the environment", "Article 48A"],
    ["protection of monuments", "Article 49"], ["separation of the judiciary from the executive", "Article 50"],
    ["fundamental duties", "Article 51A"], ["the pardoning power of the President", "Article 72"],
    ["the Council of Ministers to aid the President", "Article 74"], ["the Attorney General of India", "Article 76"],
    ["the definition of a Money Bill", "Article 110"], ["the annual financial statement", "Article 112"],
    ["the ordinance power of the President", "Article 123"], ["the advisory jurisdiction of the Supreme Court", "Article 143"],
    ["the Comptroller and Auditor General", "Article 148"], ["the pardoning power of the Governor", "Article 161"],
    ["assent to Bills by the Governor", "Article 200"], ["the ordinance power of the Governor", "Article 213"],
    ["the Finance Commission", "Article 280"], ["the All India Services", "Article 312"],
    ["the Election Commission", "Article 324"], ["President's rule in a state", "Article 356"],
    ["amendment of the Constitution", "Article 368"],
  ], { reverse: "{1} deals with which subject?" }),

  T("Polity", "The {0} Constitutional Amendment Act is primarily related to which subject?", [
    ["1st", "Addition of the Ninth Schedule"], ["7th", "Reorganisation of states"], ["24th", "Affirmation of Parliament's power to amend the Constitution"],
    ["25th", "Curtailment of the right to property"], ["42nd", "The Mini Constitution"], ["44th", "Removal of the right to property from Fundamental Rights"],
    ["52nd", "The anti-defection law"], ["61st", "Reduction of the voting age to 18"], ["73rd", "Panchayati Raj"],
    ["74th", "Urban local bodies"], ["86th", "The right to education"], ["91st", "The size of the Council of Ministers"],
    ["93rd", "Reservation in private educational institutions"], ["96th", "Replacing 'Oriya' with 'Odia'"], ["100th", "The India-Bangladesh land boundary"],
    ["101st", "The Goods and Services Tax"], ["102nd", "Constitutional status to the NCBC"], ["103rd", "Reservation for economically weaker sections"],
    ["104th", "Extension of reservation for SCs and STs"], ["105th", "Power to identify socially and educationally backward classes"],
  ], { reverse: "{1} was introduced by which Constitutional Amendment?" }),

  T("History", "Who introduced {0}?", [
    ["the Permanent Settlement", "Lord Cornwallis"], ["the Subsidiary Alliance", "Lord Wellesley"], ["the Doctrine of Lapse", "Lord Dalhousie"],
    ["local self-government", "Lord Ripon"], ["the Partition of Bengal", "Lord Curzon"], ["the Morley-Minto Reforms", "Lord Minto"],
    ["the Rowlatt Act", "Lord Chelmsford"], ["the shifting of the capital to Delhi", "Lord Hardinge"], ["the Simon Commission", "Lord Irwin"],
    ["the Poona Pact", "Lord Willingdon"], ["the Cabinet Mission", "Lord Wavell"], ["the Partition of India", "Lord Mountbatten"],
    ["the abolition of Sati", "Lord Bentinck"], ["the First Anglo-Burmese War", "Lord Amherst"], ["the annexation of Sindh", "Lord Ellenborough"],
    ["the Ilbert Bill", "Lord Ripon"], ["the Vernacular Press Act", "Lord Lytton"], ["the Indian Councils Act of 1861", "Lord Canning"],
  ], { reverse: "{1} is associated with which of the following?" }),

  T("History", "In which year did {0} take place?", [
    ["the Battle of Plassey", "1757"], ["the Battle of Buxar", "1764"], ["the First Battle of Panipat", "1526"],
    ["the Second Battle of Panipat", "1556"], ["the Third Battle of Panipat", "1761"], ["the Battle of Haldighati", "1576"],
    ["the Battle of Talikota", "1565"], ["the Battle of Wandiwash", "1760"], ["the Treaty of Amritsar", "1809"],
    ["the Treaty of Bassein", "1802"], ["the Treaty of Seringapatam", "1792"], ["the Treaty of Salbai", "1782"],
    ["the Treaty of Allahabad", "1765"], ["the Treaty of Versailles", "1919"], ["the Treaty of Westphalia", "1648"],
    ["the Battle of Waterloo", "1815"], ["the Battle of Trafalgar", "1805"], ["the French Revolution", "1789"],
    ["the Russian Revolution", "1917"], ["the American Declaration of Independence", "1776"], ["the Jallianwala Bagh massacre", "1919"],
    ["the Chauri Chaura incident", "1922"], ["the Dandi March", "1930"], ["the Quit India Movement", "1942"],
    ["the Non-Cooperation Movement", "1920"], ["the Partition of Bengal", "1905"], ["the Simon Commission's arrival", "1928"],
    ["the beginning of the First World War", "1914"], ["the end of the Second World War", "1945"], ["the founding of the Indian National Congress", "1885"],
    ["the founding of the Muslim League", "1906"], ["the Battle of Britain", "1940"], ["the D-Day landings", "1944"],
    ["the bombing of Hiroshima", "1945"], ["the Treaty of Lahore", "1846"], ["the Treaty of Tordesillas", "1494"],
  ], { reverse: "{1} is associated with which event?" }),

  T("History", "Who founded the {0} dynasty?", [
    ["Maurya", "Chandragupta Maurya"], ["Gupta", "Sri Gupta"], ["Mughal", "Babur"], ["Slave", "Qutb-ud-din Aibak"],
    ["Khilji", "Jalal-ud-din Khilji"], ["Tughlaq", "Ghiyas-ud-din Tughlaq"], ["Sayyid", "Khizr Khan"], ["Lodi", "Bahlol Lodi"],
    ["Chola", "Vijayalaya"], ["Pallava", "Simhavishnu"], ["Chalukya", "Pulakeshin I"], ["Rashtrakuta", "Dantidurga"],
    ["Pala", "Gopala"], ["Maratha", "Shivaji"], ["Sikh Empire", "Ranjit Singh"], ["Vijayanagara", "Harihara and Bukka"],
    ["Bahmani", "Alauddin Bahman Shah"], ["Ahom", "Sukaphaa"], ["Kushan", "Kujula Kadphises"], ["Haryanka", "Bimbisara"],
  ], { reverse: "{1} founded which dynasty?" }),

  T("History", "Which river was the Harappan site of {0} situated on?", [
    ["Harappa", "Ravi"], ["Mohenjo-daro", "Indus"], ["Kalibangan", "Ghaggar"], ["Lothal", "Bhogava"], ["Chanhudaro", "Indus"],
  ], { reverse: "The Harappan site on the {1} river is which of the following?" }),

  T("Geography", "Where does the {0} originate?", [
    ["Ganga", "Gangotri"], ["Yamuna", "Yamunotri"], ["Brahmaputra", "Mansarovar"], ["Indus", "Mansarovar"],
    ["Godavari", "Trimbakeshwar"], ["Krishna", "Mahabaleshwar"], ["Narmada", "Amarkantak"], ["Tapti", "Multai"],
    ["Mahanadi", "Sihawa"], ["Kaveri", "Talakaveri"], ["Sutlej", "Rakas Tal"], ["Beas", "Beas Kund"],
    ["Ravi", "Kangra"], ["Chenab", "Bara Lacha La"], ["Jhelum", "Verinag"], ["Sabarmati", "Aravalli Hills"],
    ["Damodar", "Chota Nagpur Plateau"],
  ], { reverse: "Which river originates from {1}?" }),

  T("Geography", "The {0} pass is located in which state or union territory?", [
    ["Rohtang", "Himachal Pradesh"], ["Shipki La", "Himachal Pradesh"], ["Baralacha La", "Himachal Pradesh"],
    ["Zoji La", "Ladakh"], ["Khardung La", "Ladakh"], ["Nathu La", "Sikkim"], ["Jelep La", "Sikkim"],
    ["Bomdi La", "Arunachal Pradesh"], ["Diphu", "Arunachal Pradesh"], ["Niti", "Uttarakhand"],
    ["Mana", "Uttarakhand"], ["Lipulekh", "Uttarakhand"], ["Thal Ghat", "Maharashtra"],
    ["Bhor Ghat", "Maharashtra"], ["Palghat", "Kerala"],
  ], { reverse: "The {1} pass is located in which state or union territory?" }),

  T("Geography", "{0} lake is located in which state or union territory?", [
    ["Wular", "Jammu and Kashmir"], ["Dal", "Jammu and Kashmir"], ["Chilika", "Odisha"], ["Sambhar", "Rajasthan"],
    ["Pushkar", "Rajasthan"], ["Loktak", "Manipur"], ["Vembanad", "Kerala"], ["Ashtamudi", "Kerala"],
    ["Kolleru", "Andhra Pradesh"], ["Hussain Sagar", "Telangana"], ["Nainital", "Uttarakhand"], ["Bhimtal", "Uttarakhand"],
    ["Tsomgo", "Sikkim"], ["Pangong", "Ladakh"],
  ], { reverse: "Which lake is located in {1}?" }),

  T("Art and Culture", "In which city is {0} located?", [
    ["the Taj Mahal", "Agra"], ["Agra Fort", "Agra"], ["the Red Fort", "Delhi"], ["Qutub Minar", "Delhi"],
    ["Humayun's Tomb", "Delhi"], ["India Gate", "Delhi"], ["the Gateway of India", "Mumbai"], ["Charminar", "Hyderabad"],
    ["Golconda Fort", "Hyderabad"], ["Hawa Mahal", "Jaipur"], ["Amber Fort", "Jaipur"], ["Mehrangarh Fort", "Jodhpur"],
    ["the Victoria Memorial", "Kolkata"], ["the Howrah Bridge", "Kolkata"], ["the Sun Temple", "Konark"],
    ["the Jagannath Temple", "Puri"], ["the Meenakshi Temple", "Madurai"], ["the Brihadeeswarar Temple", "Thanjavur"],
    ["the Sanchi Stupa", "Sanchi"], ["the Khajuraho temples", "Khajuraho"], ["the Elephanta Caves", "Mumbai"],
    ["the Ajanta Caves", "Aurangabad"], ["the Ellora Caves", "Aurangabad"], ["the Golden Temple", "Amritsar"],
    ["Mysore Palace", "Mysuru"], ["the Hampi monuments", "Hampi"], ["the Mahabodhi Temple", "Bodh Gaya"],
  ], { reverse: "Which of these monuments is located in {1}?" }),

  T("Geography", "{0} is located in which continent?", [
    ["India", "Asia"], ["China", "Asia"], ["Japan", "Asia"], ["Nepal", "Asia"], ["Saudi Arabia", "Asia"],
    ["France", "Europe"], ["Germany", "Europe"], ["Italy", "Europe"], ["Spain", "Europe"], ["Norway", "Europe"],
    ["Poland", "Europe"], ["Greece", "Europe"], ["Egypt", "Africa"], ["Nigeria", "Africa"], ["Kenya", "Africa"],
    ["South Africa", "Africa"], ["Ethiopia", "Africa"], ["Morocco", "Africa"], ["Canada", "North America"],
    ["Mexico", "North America"], ["Cuba", "North America"], ["Brazil", "South America"], ["Argentina", "South America"],
    ["Chile", "South America"], ["Peru", "South America"], ["Australia", "Australia"], ["New Zealand", "Australia"],
    ["Fiji", "Australia"], ["Papua New Guinea", "Australia"],
  ]),

  T("Static GK", "Which city is known as the {0}?", [
    ["Pink City", "Jaipur"], ["Blue City", "Jodhpur"], ["City of Joy", "Kolkata"], ["Detroit of India", "Chennai"],
    ["Silicon Valley of India", "Bengaluru"], ["City of Pearls", "Hyderabad"], ["Manchester of India", "Ahmedabad"],
    ["Leather City", "Kanpur"], ["Diamond City", "Surat"], ["City of Temples", "Varanasi"],
    ["City of Lakes", "Udaipur"], ["Oxford of the East", "Pune"], ["Orange City", "Nagpur"],
    ["Queen of the Arabian Sea", "Kochi"], ["Queen of Hills", "Shimla"], ["Manchester of South India", "Coimbatore"],
  ], { reverse: "{1} is known as which of the following?" }),

  T("Sports", "The {0} stadium is located in which city?", [
    ["Eden Gardens", "Kolkata"], ["Wankhede", "Mumbai"], ["M. Chinnaswamy", "Bengaluru"], ["M.A. Chidambaram", "Chennai"],
    ["Arun Jaitley", "Delhi"], ["Narendra Modi", "Ahmedabad"], ["Sawai Mansingh", "Jaipur"], ["Punjab Cricket Association", "Mohali"],
    ["Rajiv Gandhi International", "Hyderabad"], ["Green Park", "Kanpur"], ["Barabati", "Cuttack"], ["D.Y. Patil", "Navi Mumbai"],
    ["Saurashtra Cricket Association", "Rajkot"], ["Vidarbha Cricket Association", "Nagpur"], ["Himachal Pradesh Cricket Association", "Dharamshala"],
  ], { reverse: "The {1} stadium is located in which city?" }),

  T("Static GK", "When is {0} observed?", [
    ["Republic Day", "26 January"], ["Independence Day", "15 August"], ["Gandhi Jayanti", "2 October"],
    ["Teachers' Day", "5 September"], ["Children's Day", "14 November"], ["International Yoga Day", "21 June"],
    ["World Environment Day", "5 June"], ["World Health Day", "7 April"], ["International Women's Day", "8 March"],
    ["World Water Day", "22 March"], ["World AIDS Day", "1 December"], ["Human Rights Day", "10 December"],
    ["National Science Day", "28 February"], ["National Sports Day", "29 August"], ["Doctors' Day", "1 July"],
    ["Engineers' Day", "15 September"], ["World Book Day", "23 April"], ["Earth Day", "22 April"],
    ["International Labour Day", "1 May"], ["World Population Day", "11 July"], ["National Voters' Day", "25 January"],
    ["Army Day", "15 January"], ["Navy Day", "4 December"], ["Air Force Day", "8 October"],
    ["World Tourism Day", "27 September"], ["International Literacy Day", "8 September"], ["National Unity Day", "31 October"],
    ["Constitution Day", "26 November"], ["National Youth Day", "12 January"], ["World Wildlife Day", "3 March"],
  ], { reverse: "{1} is observed as which day?" }),

  T("Static GK", "What is the national {0} of India?", [
    ["animal", "Tiger"], ["bird", "Peacock"], ["flower", "Lotus"], ["tree", "Banyan"],
    ["fruit", "Mango"], ["river", "Ganga"], ["anthem", "Jana Gana Mana"], ["song", "Vande Mataram"],
    ["currency", "Rupee"], ["emblem", "Lion Capital of Ashoka"], ["calendar", "Saka"], ["aquatic animal", "Gangetic Dolphin"],
  ]),

  T("Static GK", "Who was the first {0} of India?", [
    ["President", "Dr. Rajendra Prasad"], ["Prime Minister", "Jawaharlal Nehru"], ["Governor-General of independent India", "Lord Mountbatten"],
    ["Indian Governor-General", "C. Rajagopalachari"], ["woman Prime Minister", "Indira Gandhi"], ["woman President", "Pratibha Patil"],
    ["woman Governor", "Sarojini Naidu"], ["woman Chief Minister", "Sucheta Kripalani"], ["woman IPS officer", "Kiran Bedi"],
    ["Indian astronaut", "Rakesh Sharma"], ["Nobel laureate", "Rabindranath Tagore"], ["recipient of the Bharat Ratna", "C. Rajagopalachari"],
    ["Chief Justice of India", "H.J. Kania"], ["Speaker of the Lok Sabha", "G.V. Mavalankar"], ["Field Marshal", "S.H.F.J. Manekshaw"],
    ["Indian to win an individual Olympic gold", "Abhinav Bindra"], ["woman to climb Mount Everest", "Bachendri Pal"],
    ["Indian satellite", "Aryabhata"], ["Deputy Prime Minister", "Sardar Vallabhbhai Patel"], ["Education Minister", "Maulana Abul Kalam Azad"],
    ["Law Minister", "B.R. Ambedkar"], ["Home Minister", "Sardar Vallabhbhai Patel"], ["Defence Minister", "Baldev Singh"],
    ["President of the Indian National Congress", "W.C. Banerjee"], ["woman President of the Indian National Congress", "Annie Besant"],
    ["woman judge of the Supreme Court", "Fathima Beevi"], ["Chief Election Commissioner", "Sukumar Sen"], ["Governor of the Reserve Bank of India", "C.D. Deshmukh"],
  ], { reverse: "{1} was the first person to hold which of the following offices in India?" }),
];

const EXTRA = [
  T("Geography", "In which state is the hill station {0} located?", [
    ["Shimla", "Himachal Pradesh"], ["Manali", "Himachal Pradesh"], ["Dharamshala", "Himachal Pradesh"], ["Mussoorie", "Uttarakhand"],
    ["Nainital", "Uttarakhand"], ["Darjeeling", "West Bengal"], ["Kalimpong", "West Bengal"], ["Munnar", "Kerala"],
    ["Ooty", "Tamil Nadu"], ["Kodaikanal", "Tamil Nadu"], ["Mahabaleshwar", "Maharashtra"], ["Lonavala", "Maharashtra"],
    ["Mount Abu", "Rajasthan"], ["Gulmarg", "Jammu and Kashmir"], ["Pahalgam", "Jammu and Kashmir"], ["Coorg", "Karnataka"],
  ], { reverse: "Which hill station is located in {1}?" }),

  T("Geography", "The {0} port is located in which state?", [
    ["Kandla", "Gujarat"], ["Mundra", "Gujarat"], ["Jawaharlal Nehru", "Maharashtra"], ["Mumbai", "Maharashtra"],
    ["Marmagao", "Goa"], ["New Mangalore", "Karnataka"], ["Cochin", "Kerala"], ["Chennai", "Tamil Nadu"],
    ["Tuticorin", "Tamil Nadu"], ["Visakhapatnam", "Andhra Pradesh"], ["Paradip", "Odisha"], ["Haldia", "West Bengal"],
    ["Kolkata", "West Bengal"],
  ]),

  T("Geography", "Which state is the largest producer of {0} in India?", [
    ["wheat", "Uttar Pradesh"], ["rice", "West Bengal"], ["sugarcane", "Uttar Pradesh"], ["cotton", "Gujarat"],
    ["tea", "Assam"], ["coffee", "Karnataka"], ["jute", "West Bengal"], ["maize", "Karnataka"],
    ["groundnut", "Gujarat"], ["soybean", "Madhya Pradesh"], ["onion", "Maharashtra"], ["potato", "Uttar Pradesh"],
    ["mango", "Uttar Pradesh"], ["banana", "Andhra Pradesh"], ["rubber", "Kerala"],
  ], { reverse: "{1} is the largest producer of which crop in India?" }),
];

module.exports = { TABLES: TABLES.concat(EXTRA) };
