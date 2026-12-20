// Prompt bank for Kamaʻāina.
// Each prompt has five answer tiers, from most common to rarest:
//   [0] Iʻa 10 · [1] Heʻe 30 · [2] Honu 60 · [3] Koholā 85 · [4] Manō 100
// Each answer is "Display name|alias|alias". Matching ignores case, ʻokina,
// macrons, punctuation and spacing, and forgives a small typo on long names.
window.PROMPTS = [
  {
    q: "Name a Hawaiian island",
    t: [
      ["Oʻahu", "Maui"],
      ["Hawaiʻi Island|Big Island|Hawaii", "Kauaʻi"],
      ["Molokaʻi", "Lānaʻi"],
      ["Niʻihau", "Kahoʻolawe"],
      ["Nihoa", "Mokumanamana|Necker|Necker Island", "Midway|Kuaihelani|Midway Atoll", "Laysan|Kauō", "Lisianski|Papaʻāpoho", "Kure|Kure Atoll|Hōlanikū", "French Frigate Shoals|Lalo", "Pearl and Hermes|Pearl and Hermes Atoll|Manawai", "Gardner Pinnacles|Pūhāhonu", "Molokini", "Lehua", "Kaʻula", "Ford Island|Mokuʻumeʻume", "Mokoliʻi|Chinamans Hat", "Mokulua|Mokuluas|Moku Nui", "Coconut Island|Moku o Loʻe", "Manana|Rabbit Island"]
    ]
  },
  {
    q: "Name a beach on Oʻahu",
    t: [
      ["Waikīkī"],
      ["Lanikai", "Sunset Beach|Sunset", "Waimea Bay", "Hanauma Bay|Hanauma", "Kailua|Kailua Beach"],
      ["Pipeline|Banzai Pipeline|ʻEhukai", "Ala Moana|Ala Moana Beach", "Makapuʻu", "Sandy Beach|Sandys", "Waimānalo", "Haleʻiwa|Haleiwa Beach", "Ko Olina|Koolina", "Kualoa"],
      ["Kahana Bay", "Bellows", "Mokulēʻia", "Mākaha", "Yokohama|Keawaʻula", "Pounders|Lāʻie Beach", "Laniakea", "Sharks Cove|Pūpūkea", "Kaʻaʻawa", "Kaimana|Sans Souci", "Queens|Queens Beach", "Kahala|Waiʻalae", "Diamond Head Beach", "Turtle Bay|Kuilima", "Electric Beach|Kahe Point"],
      ["Sherwoods|Puʻuō", "Kaiona", "Swanzy", "Punaluʻu", "Mālaekahana", "Keaʻau", "Pōkaʻī Bay", "Nānākuli", "White Plains", "Kalama", "Hauʻula", "Kawela Bay", "Ewa Beach|ʻEwa Beach", "Barbers Point|Kalaeloa", "Ke Iki", "Papaʻiloa|Police Beach", "Kahuku", "Kūhiō|Kuhio Beach", "Fort DeRussy", "Makua|Mākua", "Kaʻena Point"]
    ]
  },
  {
    q: "Name a fish you'd find in Hawaiʻi",
    t: [
      ["ʻAhi|tuna|yellowfin", "Mahimahi|mahi|dorado"],
      ["Humuhumunukunukuāpuaʻa|humuhumu|reef triggerfish|triggerfish", "Ono|wahoo", "Opah|moonfish"],
      ["Uhu|parrotfish", "Aku|skipjack", "ʻŌpakapaka|pink snapper", "Onaga|red snapper|ruby snapper", "Moi|threadfin", "Ulua|giant trevally|trevally", "Manini|convict tang", "Yellow tang|lauʻīpala", "Moorish idol|kihikihi"],
      ["Butterflyfish|lauwiliwili|kikakapu", "Papio", "Akule|bigeye scad", "ʻŌpelu|mackerel scad", "Hāpuʻupuʻu|grouper|sea bass", "Weke|goatfish", "Nenue|chub|rudderfish", "Uku|gray snapper|grey snapper", "Kajiki|blue marlin|marlin", "Shutome|swordfish", "Monchong", "Kala|unicornfish", "Puhi|eel|moray|moray eel", "Kumu", "Taʻape|bluestripe snapper", "Hīnālea|wrasse", "Pufferfish|ʻōʻopu hue|puffer"],
      ["ʻAweoweo|bigeye", "Mamo|sergeant major", "Kole|goldring surgeonfish", "Lai|leatherback|queenfish", "Awa|milkfish", "ʻAmaʻama|mullet", "Āholehole|flagtail", "ʻŌʻio|bonefish", "Palani|eyestripe surgeonfish", "Nairagi|striped marlin", "Kūpīpī", "Maiko", "ʻUʻu|soldierfish|menpachi", "Pāoʻo|blenny", "ʻOʻopu|goby", "Kākū|barracuda", "Mano|shark"]
    ]
  },
  {
    q: "Name a local Hawaiʻi food",
    t: [
      ["Poke|poke bowl", "Spam musubi|musubi"],
      ["Loco moco", "Shave ice|shaved ice", "Poi", "Kālua pig|kalua pork|kalua", "Plate lunch", "Malasada|malasadas"],
      ["Laulau", "Haupia", "Saimin", "Huli huli chicken|huli huli", "Lomi salmon|lomilomi salmon", "Manapua", "Mac salad|macaroni salad", "Chicken long rice", "Garlic shrimp", "Spam eggs rice|spam and eggs|spam eggs", "Oxtail soup|oxtail", "Korean chicken", "Spam", "Beef stew", "Hamburger steak"],
      ["Pipikaula", "Butter mochi", "Kūlolo", "Squid lūʻau|luau stew", "Li hing mui|crack seed", "Chicken katsu|katsu", "Smoke meat", "Andagi|andagi", "ʻOpihi|limpets", "Kalbi|kalbi ribs", "Spam fried rice", "Teri beef|teriyaki beef", "Shoyu chicken", "Lilikoʻi butter|passion fruit butter", "Hawaiian sweet bread|sweet bread", "Meat jun", "Fried saimin", "Gau gee", "Chow fun", "Pork adobo|adobo", "Lumpia", "Pancit", "Mochiko chicken", "Kim chee|kimchi", "Okinawan sweet potato|purple sweet potato", "Ahi limu poke|limu poke", "Poi mochi", "Dry mein"],
      ["ʻInamona", "Pateles|pasteles|pateles", "Arare|kakimochi", "Furikake chex|furikake mix", "Manjū|manju", "Chi chi dango|mochi", "Pohole", "ʻUlu|breadfruit", "Limu|seaweed", "Tako poke|tako", "Chili pepper water", "Hurricane popcorn", "Cone sushi|inari", "Pūlehu", "Portuguese sausage|portuguese bean soup", "Taro rolls|taro bread", "Guava chiffon|guava cake", "Pinakbet", "Dinuguan", "Bittermelon|ampalaya", "Pork hash", "Half moon", "Gau|nian gao", "Jai", "Nishime", "Kinpira gobo|kinpira", "Ozoni", "Kanten", "Sweet sour spare ribs", "Ogo|pickled ogo", "Pāʻiʻai|paiai", "Chocolate haupia pie|haupia pie", "Coco puffs", "Okazu|okazuya", "Bento"]
    ]
  },
  {
    q: "Name a Hawaiian aliʻi (ruler or high chief)",
    t: [
      ["Kamehameha I|Kamehameha|Kamehameha the Great"],
      ["Liliʻuokalani|Queen Liliuokalani", "Kalākaua|King Kalakaua|David Kalakaua"],
      ["Kamehameha II|Liholiho", "Kamehameha III|Kauikeaouli", "Kamehameha IV|Alexander Liholiho", "Kamehameha V|Lot Kapuaiwa|Lot Kamehameha", "Lunalilo|William Lunalilo", "Kaʻahumanu|Queen Kaahumanu", "Princess Kaʻiulani|Kaiulani"],
      ["Kaumualiʻi", "Kahekili", "Kalaniʻōpuʻu", "Keōpūolani", "Queen Emma|Emma Rooke|Emma", "Bernice Pauahi Bishop|Pauahi|Princess Pauahi", "Prince Kūhiō|Kuhio|Jonah Kuhio Kalanianaole", "Keʻelikōlani|Ruth Keelikolani|Princess Ruth"],
      ["Kīwalaʻō", "Kekāuluohi", "Kīnaʻu", "Keōua", "Kahahana", "Peleioholani", "ʻUmi|Umi a Liloa", "Līloa", "Kāʻeokūlani|Kaeo", "Kalanikupule", "Kapiʻolani|Queen Kapiolani", "Kekuaokalani", "Kamakahelei", "Keawe", "Piʻilani", "Kiha a Piilani|Kiha", "Hoapili", "Kalanimoku"]
    ]
  },
  {
    q: "Name a volcano or crater in Hawaiʻi",
    t: [
      ["Kīlauea", "Mauna Loa"],
      ["Mauna Kea", "Haleakalā", "Diamond Head|Lēʻahi"],
      ["Hualālai", "Kohala", "Punchbowl|Puowaina", "Koko Head|Koko Crater|Kohelepelepe", "Halemaʻumaʻu"],
      ["Kamaʻehuakanaloa|Loihi|Lōʻihi", "Waiʻanae", "Koʻolau", "Puʻu ʻŌʻō|Puu Oo", "Kīlauea Iki", "Mokuʻāweoweo", "Waiʻaleʻale|Wai'ale'ale", "Hanauma|Hanauma crater", "Mauna Ulu"],
      ["West Maui|Mauna Kahālāwai|Mauna Kahalawai", "East Molokaʻi|Wailau", "Tantalus|Puʻu ʻŌhiʻa", "Salt Lake Crater|Āliamanu", "Puʻu Puaʻi", "Kapoho", "Puʻu Wēkiu", "Lānaʻi|Pālāwai", "Makaʻopuhi", "Pauahi crater", "Lua Manu", "Keanakākoʻi", "Ulupau"]
    ]
  },
  {
    q: "Name a Hawaiian word people use every day",
    t: [
      ["Aloha", "Mahalo"],
      ["ʻOhana", "Hula", "Lei", "Lūʻau", "ʻUkulele", "Wikiwiki|wiki wiki"],
      ["Keiki", "Kōkua", "Pau", "Mauka", "Makai", "Kāne", "Wahine", "Haole", "Pono", "Ono|ʻono", "Lānai", "Kahuna", "ʻĀina", "Kapu", "Honu"],
      ["Kuleana", "Hale", "Puka", "Hapa", "Kamaʻāina", "Malihini", "Akamai", "Pūpū", "Pilikia", "Lolo", "Huhū", "Kai", "Moana", "Mele", "Mana", "Kupuna|kūpuna", "Kumu", "Hana hou|hanahou", "ʻŌkole|okole", "ʻŌpala|opala", "Kolohe", "Pupule", "Hāpai|hapai", "Hemo", "Makana", "Nui", "Kākou|kakou", "Wai"],
      ["Hoʻoponopono", "Lōkahi", "Kaona", "Holoholo", "Kuʻuipo", "Kīpuka", "Wela", "Hauʻoli", "Manaʻo", "Makua", "Pule", "Hoʻomalimali", "Nani", "Lanakila", "Laulima", "Mālama", "Ea", "Hilahila", "Mākaukau", "ʻAʻole", "ʻAe", "Kaukau", "Paniolo", "Hōʻailona", "Kapakahi", "Liʻiliʻi|liilii", "Pōmaikaʻi|pomaikai", "Maikaʻi|maikai", "Hoʻolauleʻa|hoolaulea", "Pāʻina|paina", "Kanikapila", "Hōʻike|hoike", "Kāhea|kahea", "Kuʻu|kuu"]
    ]
  },
  {
    q: "Name a bird found in Hawaiʻi",
    t: [
      ["Nēnē|Hawaiian goose"],
      ["Myna|mynah", "Pueo|owl|Hawaiian owl", "Albatross|Mōlī|Laysan albatross", "Chicken|rooster|moa"],
      ["ʻIʻiwi", "ʻApapane", "ʻAlalā|Hawaiian crow", "ʻIo|Hawaiian hawk", "Koloa|Hawaiian duck", "Zebra dove|dove", "Cardinal|red-crested cardinal|northern cardinal", "Pigeon"],
      ["ʻAmakihi", "ʻElepaio", "ʻAkepa", "ʻAkiapōlāʻau", "Palila", "ʻAlae ʻula|Hawaiian gallinule|moorhen", "Aeʻo|Hawaiian stilt|stilt", "Kōlea|Pacific golden plover|plover", "ʻIwa|frigatebird", "ʻUaʻu|Hawaiian petrel|petrel", "Koaʻe|tropicbird", "Puaiohi", "Java sparrow", "Common waxbill", "Mejiro|Japanese white-eye|white-eye"],
      ["ʻŌʻō|Kauai oo", "Mamo|Hawaii mamo", "ʻĀkohekohe", "Kiwikiu|Maui parrotbill", "Poʻouli", "ʻAkikiki", "ʻAkekeʻe", "ʻAnianiau", "ʻŌmaʻo", "ʻAlauahio", "ʻŌʻū", "Nukupuʻu", "Noio|noddy|black noddy", "Manu-o-Kū|white tern|fairy tern", "ʻUaʻu kani|shearwater|wedge-tailed shearwater", "ʻAlae keʻokeʻo|Hawaiian coot|coot", "ʻAuku'u|night heron|black-crowned night heron", "Kioea|bristle-thighed curlew", "ʻŪlili|wandering tattler", "ʻAkialoa"]
    ]
  },
  {
    q: "Name a famous person from Hawaiʻi",
    t: [
      ["Barack Obama|Obama"],
      ["Bruno Mars", "Duke Kahanamoku|Duke", "Jason Momoa|Momoa", "Israel Kamakawiwoʻole|Iz|Bruddah Iz|Israel"],
      ["Nicole Kidman", "Bette Midler", "Marcus Mariota|Mariota", "Tua Tagovailoa|Tua", "Jake Shimabukuro", "Bethany Hamilton", "Daniel Inouye|Inouye", "Don Ho", "Princess Kaʻiulani|Kaiulani", "Eddie Aikau"],
      ["Carissa Moore", "Michelle Wie|Michelle Wie West", "Timothy Olyphant", "Jack Johnson", "Ellison Onizuka|Onizuka", "Patsy Mink", "Steve Case", "Tia Carrere", "Kelly Hu", "Auliʻi Cravalho", "Max Holloway", "BJ Penn|B.J. Penn", "Akebono", "Konishiki", "Lauren Graham", "Shane Victorino", "Mazie Hirono", "Brian Schatz", "Tulsi Gabbard", "Keali'i Reichel|Kealii Reichel", "Dwayne Johnson|The Rock", "Nicole Scherzinger", "Kelly Preston", "Jason Scott Lee", "Ryan Higa|nigahiga", "Mark Dacascos"],
      ["Nainoa Thompson", "Gabby Pahinui", "Mary Kawena Pukui|Pukui", "Hiram Fong", "Musashimaru", "Kurt Suzuki", "John John Florence", "Kai Lenny", "Kolten Wong", "Benny Agbayani", "Henry Kapono", "Willie K", "Keola Beamer", "Robert Cazimero|Roland Cazimero|Brothers Cazimero", "George Ariyoshi", "Daniel Akaka|Akaka", "Bernice Pauahi Bishop", "Rell Sunn", "Rap Reiplinger|Rap", "Frank DeLima", "Andy Bumatai", "Augie T|Augie Tulba", "Brook Lee", "Angela Perez Baraquio", "Lois-Ann Yamanaka", "Haunani-Kay Trask", "George Helm"]
    ]
  },
  {
    q: "Name a town on Hawaiʻi Island",
    t: [
      ["Hilo", "Kona|Kailua-Kona|Kailua Kona"],
      ["Waimea|Kamuela", "Volcano|Volcano Village", "Captain Cook", "Pāhoa", "Hāwī", "Honokaʻa"],
      ["Waikoloa", "Kapaʻau", "Hōlualoa", "Keaʻau", "Nāʻālehu", "Kealakekua", "Pāhala", "Laupāhoehoe", "Kawaihae"],
      ["Honomū", "Papaikou", "Pepeʻekeo", "Ocean View", "Hakalau", "Kurtistown", "Mountain View", "Kainaliu", "Kalapana", "Puakō", "Hoʻokena", "Miloliʻi", "Keauhou", "Waipiʻo"],
      ["Pāʻauilo", "Ninole", "Wood Valley", "Kukuihaele", "Hōnaunau", "Kalaoa", "Kahaluʻu", "Papa Bay", "Kapoho", "Leilani Estates", "Hawaiian Paradise Park", "Orchidland", "Fern Acres", "Pāpaʻaloa", "Ōʻōkala", "Paukaa", "Wainaku", "Mahukona", "Kohala"]
    ]
  },
  {
    q: "Name a town on Maui",
    t: [
      ["Lahaina", "Kīhei"],
      ["Pāʻia", "Hāna", "Wailea", "Kahului", "Kāʻanapali", "Kapalua", "Makawao", "Wailuku"],
      ["Kula", "Haʻikū", "Pukalani", "Nāpili", "Mākena", "Māʻalaea", "Kahakuloa", "Olowalu", "Kīpahulu"],
      ["Waiheʻe", "Waiehu", "Keʻanae", "Nāhiku", "Huelo", "Spreckelsville", "Kēōkea", "Honokōwai", "Kahana", "Puʻunēnē", "Kaupō", "ʻUlupalakua", "Hāliʻimaile"],
      ["Kuau", "Kanaio", "Waikapū", "Kaʻeleku", "Honolua", "Wahikuli", "Launiupoko", "Ukumehame", "Paukūkalo", "Omaopio", "Pulehu", "Kealahou", "Honokahua", "Puʻukoliʻi", "Hāmoa"]
    ]
  },
  {
    q: "Name a place on Kauaʻi",
    t: [
      ["Nā Pali Coast|Na Pali|Napali", "Waimea Canyon"],
      ["Hanalei", "Poʻipū", "Princeville", "Līhuʻe", "Kapaʻa"],
      ["Kōloa", "Wailua", "Kīlauea|Kilauea Lighthouse", "Hanapēpē", "Kōkeʻe", "Kalalau", "Tunnels|Makua Beach", "Anahola", "Kekaha", "Polihale"],
      ["Kalāheo", "ʻEleʻele", "Waimea", "Hāʻena", "Kealia", "Lāwaʻi", "Waiʻaleʻale|Mount Waialeale", "Alakaʻi Swamp|Alakai", "Moloaʻa", "Spouting Horn", "Fern Grotto", "Queens Bath", "Hanakāpīʻai", "Keʻe Beach|Keʻe", "Opaekaa Falls"],
      ["Wainiha", "Kalihiwai", "ʻŌmaʻo", "Kukuiʻula", "Puhi", "Hanamāʻulu", "Kīpū", "Mānā", "Nuʻalolo", "Honopū", "Anini", "Lumahai", "Māhāʻulepū", "Nāwiliwili", "Kapaia", "Kilohana", "Lydgate", "Nounou|Sleeping Giant", "Kīpū Kai"]
    ]
  },
  {
    q: "Name a town or neighborhood on Oʻahu",
    t: [
      ["Honolulu", "Waikīkī"],
      ["Kailua", "Kāneʻohe", "Haleʻiwa", "Pearl City", "ʻAiea", "Kapolei", "ʻEwa Beach|Ewa", "Mililani", "Hawaiʻi Kai"],
      ["Waipahu", "Wahiawā", "Kaimukī", "Mānoa", "Kāhala", "Lāʻie", "Waimānalo", "Nuʻuanu", "Makiki", "Kalihi", "Waiʻanae", "Mākaha", "Kakaʻako", "Chinatown"],
      ["Pālolo", "Kapahulu", "Mōʻiliʻili", "McCully", "Salt Lake", "Kaʻaʻawa", "Hauʻula", "Punaluʻu", "Kahuku", "Nānākuli", "Māʻili", "Waialua", "Kuliʻouʻou", "ʻĀina Haina", "Niu Valley", "Moanalua", "Waikele", "Makakilo", "Ko Olina", "Downtown|Downtown Honolulu", "Waipiʻo|Waipio", "Kalihi Valley", "St. Louis Heights|Saint Louis Heights", "Sunset Beach", "Kualoa"],
      ["Kunia|Royal Kunia", "Kalaeloa", "Hālawa", "Pālama", "Liliha", "Iwilei", "Kapālama", "Kahaluʻu", "Waiāhole", "Waikāne", "ʻĀhuimanu", "Enchanted Lake", "Mokulēʻia", "Pauoa", "Wilhelmina Rise", "Maunawili", "Lanikai", "Pūpūkea", "Hōʻaeʻae", "Waiau", "Kalama Valley", "Foster Village", "Whitmore Village", "Dowsett Highlands", "ʻĀlewa Heights|Alewa Heights", "Pacific Heights", "Maunalani Heights", "Village Park", "Gentry", "Ocean Pointe", "Iroquois Point", "Temple Valley", "Kawela", "Black Point", "Portlock", "Hahaʻione|Hahaione", "Waiʻalae Iki|Waialae Iki", "Wailupe", "Mililani Mauka", "Launani Valley", "Kalihi Kai", "Kamehameha Heights", "Papakōlea|Papakolea", "Lualualei", "Mānana|Manana", "Waimalu", "Newtown", "Pearl City Peninsula"]
    ]
  },
  {
    q: "Name a flower or plant found in Hawaiʻi",
    t: [
      ["Hibiscus|yellow hibiscus|maʻo hau hele", "Plumeria|frangipani"],
      ["Orchid", "Bird of paradise", "Ginger|red ginger|torch ginger|ʻawapuhi", "Pīkake|jasmine", "Anthurium", "Protea", "Heliconia|lobster claw"],
      ["ʻŌhiʻa lehua|ohia|lehua", "Silversword|ʻāhinahina", "Naupaka", "Ti|kī|ti leaf", "Taro|kalo", "Koa", "Puakenikeni", "Tuberose", "Maile", "ʻIlima", "Bougainvillea", "Monstera", "Kukui|candlenut"],
      ["Hala|pandanus|lauhala", "ʻUlu|breadfruit", "Noni", "Hāpuʻu|tree fern", "Mokihana", "Lokelani", "Kou", "Milo", "Kamani", "ʻŌhai aliʻi|pride of barbados", "Crown flower|pua kalaunu", "Wiliwili", "Sandalwood|ʻiliahi", "Pua aloalo", "Banyan"],
      ["Kokiʻo|kokiʻo keʻokeʻo", "Hinahina", "ʻIliau", "Hāhā|cyanea", "ʻŌlulu|alula|cabbage on a stick", "Pōhinahina", "Paʻu o Hiʻiaka", "ʻĀkia", "ʻŪlei", "ʻŌhelo", "Māmaki", "ʻAmaʻu", "Uluhe", "ʻIlieʻe", "Nehe", "ʻAkulikuli", "Pōpolo", "ʻUki ʻuki", "Māmane", "Naio", "Kōpiko", "Lama"]
    ]
  },
  {
    q: "Name a sea animal you could see in Hawaiʻi",
    t: [
      ["Honu|green sea turtle|sea turtle|turtle", "Humpback whale|whale|koholā"],
      ["Monk seal|Hawaiian monk seal|seal|ʻīlio holo i ka uaua", "Dolphin|spinner dolphin|naiʻa", "Manta ray|manta|hāhālua", "Shark|manō|tiger shark"],
      ["Octopus|heʻe|tako", "Eel|moray|puhi", "Sea urchin|wana|urchin", "Hawksbill|honuʻea", "Box jellyfish|jellyfish", "Coral", "Man o war|Portuguese man o war", "Eagle ray|spotted eagle ray|hīhīmanu", "Stingray"],
      ["ʻOpihi|limpet", "Sea cucumber|loli", "Slate pencil urchin|hāʻukeʻuke", "Crab|ʻaʻama|ghost crab|ʻōhiki", "Lobster|ula|spiny lobster", "Sea star|starfish|peʻa", "Nudibranch", "Squid|mūheʻe", "Pilot whale", "Spotted dolphin", "Whitetip reef shark|whitetip", "Bottlenose dolphin", "Hermit crab"],
      ["Leatherback|leatherback turtle", "Hammerhead|manō kihikihi", "Beaked whale|Cuviers beaked whale", "False killer whale", "ʻŌpae|shrimp", "ʻŌpae ʻula|red shrimp", "Bobtail squid|Hawaiian bobtail squid", "Spanish dancer", "Cowry|cowrie|leho", "Tritons trumpet|pū", "Sea hare|kualakai", "Mantis shrimp", "Christmas tree worm", "Feather duster", "Sperm whale", "Orca|killer whale", "Pygmy killer whale", "Melon-headed whale", "Frogfish", "Garden eel", "Olive ridley"]
    ]
  },
  {
    q: "Name a song about Hawaiʻi or by a Hawaiian artist",
    t: [
      ["Over the Rainbow|Somewhere over the rainbow|Over the Rainbow What a Wonderful World", "Aloha ʻOe|Aloha Oe"],
      ["Tiny Bubbles", "Blue Hawaii", "Hawaiian Roller Coaster Ride", "Hawaii Five-O|Hawaii Five-O theme|Hawaii 5-0", "Pearly Shells", "Mele Kalikimaka", "Hawaiʻi Ponoʻī"],
      ["Hawaiʻi 78|Hawaii 78", "My Little Grass Shack|Little Grass Shack", "Lovely Hula Hands", "Sweet Leilani", "Hiʻilawe", "White Sandy Beach|White Sandy Beach of Hawaii", "Kaulana Nā Pua", "Hawaiian Wedding Song|Ke Kali Nei Au", "Hawaiian Lullaby", "Hawaiʻi Aloha|Hawaii Aloha"],
      ["E Ala E", "Kawika", "Waimānalo Blues", "Puamana", "Kuʻu Home O Kahaluʻu", "Honolulu City Lights", "Island Style", "Henehene Kou ʻAka", "Pūpū Hinuhinu", "Beyond the Reef", "Lahainaluna", "Molokaʻi Slide", "Ka Uluwehi O Ke Kai", "Hanalei Moon", "Hōlei", "Better Together", "Banana Pancakes", "Just the Way You Are", "Uptown Funk", "Kawaipunahele", "Hawaiian Supaman"],
      ["Ahi Wela", "Wahine ʻIlikea", "Kaimana Hila", "Waikīkī", "Ulupalakua", "Kaʻa Ahi Kahului", "Hula O Makee", "Hawaiian Soul", "Nā Moku ʻEhā", "Kaleohano", "Pua Lililehua", "Kuʻu Pua I Paoakalani", "Hele On to Kauai", "Sanoe", "Kanaka Waiwai", "Ka Makani Kāʻili Aloha|Ka Makani Kaili Aloha", "Kona Kai ʻŌpua|Kona Kai Opua", "Pua Hone"]
    ]
  },
  {
    q: "Name something you'd see at a lūʻau",
    t: [
      ["Hula|hula dancers", "Lei", "Kālua pig|pig|roast pig"],
      ["Poi", "Fire dance|fire knife|fire dancer|siva afi", "Mai tai", "ʻUkulele", "Grass skirt|hula skirt", "Haupia"],
      ["Lomi salmon", "Laulau", "Conch shell|pū|conch", "Tiki torch|tiki torches", "Imu|underground oven", "Pūpū", "Coconut", "Ipu|gourd drum", "Chicken long rice", "Poke", "Pineapple", "Slack key|slack key guitar", "Steel guitar"],
      ["ʻUlīʻulī|feather gourd", "Pūʻili|bamboo rattle", "Kālaʻau|sticks", "ʻIliʻili|stones", "Pahu|drum", "Kūlolo", "Squid lūʻau", "ʻOpihi", "Sweet potato|ʻuala", "Ti leaves", "Tiki|tiki carving", "Coconut bra", "Aloha shirt"],
      ["Oli|chant", "Kahiko", "ʻAuana", "Hoʻokupu", "Pāʻū", "Kūpeʻe|anklets", "Haku lei", "Kapa|tapa", "Ipu heke", "Kukui nut lei|kukui lei", "Kumu hula", "Kahili", "Lauhala mat|lauhala", "Kava|ʻawa", "Hale|thatched hut", "Torch lighting", "Pule|blessing"]
    ]
  },
  {
    q: "Name a hike in Hawaiʻi",
    t: [
      ["Diamond Head|Lēʻahi"],
      ["Koko Head|Koko Crater stairs|Koko Head stairs", "Mānoa Falls", "Lanikai Pillbox|Kaiwa Ridge|pillbox", "Kalalau|Kalalau Trail", "Stairway to Heaven|Haʻikū Stairs", "Makapuʻu Lighthouse|Makapuu"],
      ["Kuliʻouʻou Ridge", "Olomana|Three Peaks", "Kīlauea Iki", "Waimea Canyon", "Pīpīwai|bamboo forest", "Sliding Sands|Keonehēʻeheʻe", "Crouching Lion|Puʻu Manamana", "Kaʻena Point", "ʻAiea Loop", "Maunawili Falls", "Hanakāpīʻai", "Sleeping Giant|Nounou", "Waiheʻe Ridge", "Ehukai Pillbox"],
      ["Wiliwilinui", "Lanipō", "Hawaiʻi Loa Ridge", "Tantalus|Puʻu ʻŌhiʻa", "Kuaokalā", "Mauna Loa Trail", "Halemaʻumaʻu Trail", "Pololū", "Waipiʻo", "Kalepa Ridge", "Awaʻawapuhi", "Pihea", "Alakaʻi Swamp", "Twin Falls", "Judd Trail", "Hoapili|Kings Trail", "Lulumahu", "Ka Iwi", "Puʻu Pia"],
      ["Bowman", "Mount Kaʻala|Kaala", "Kalāwahine", "Mānana", "Waimano", "Mauʻumae", "Pali Puka", "Moanalua Valley|Kamananui", "Kalaupapa|Kalaupapa Trail", "Muliwai", "Kīlohana", "Nāpau Crater", "Puʻu Huluhulu", "Nuʻalolo", "Halemanu", "Kaunala", "Mauna Kea Summit Trail|Humuʻula", "Kapaʻa Ridge", "Puʻu Māʻeliʻeli", "Hauʻula Loop", "Kalaupapa Lookout"]
    ]
  },
  {
    q: "Name an official Hawaiʻi state symbol",
    t: [
      ["Humuhumunukunukuāpuaʻa|state fish|humuhumu|reef triggerfish", "Nēnē|state bird"],
      ["Yellow hibiscus|maʻo hau hele|hibiscus|state flower", "Humpback whale|state marine mammal", "Hawaiʻi Ponoʻī|state song", "Kukui|candlenut|state tree"],
      ["Hula|state dance", "Hawaiian monk seal|monk seal|state mammal", "Aloha State|nickname", "State flag|Ka Hae Hawaiʻi|flag", "State seal|seal"],
      ["ʻŌpeʻapeʻa|Hawaiian hoary bat|hoary bat|state land mammal", "Black coral|state gem", "Kamehameha butterfly|pulelehua|state insect", "Surfing|state individual sport", "Outrigger canoe paddling|canoe paddling|state team sport"],
      ["Ua Mau ke Ea o ka ʻĀina i ka Pono|state motto|motto", "Hawaiian language|ʻōlelo Hawaiʻi|state language", "Aloha|aloha spirit|state spirit", "Kalo|taro|state plant", "Lokelani|Maui flower", "Mokihana|Kauai flower", "Lehua|Hawaii island flower", "ʻIlima|Oahu flower", "Kukui blossom|Molokai flower", "Kaunaʻoa|Lanai flower", "Pūpū shell|Niihau flower", "Hinahina|Kahoolawe flower"]
    ]
  },
  {
    q: "Name a landmark on Oʻahu",
    t: [
      ["Pearl Harbor|USS Arizona|USS Arizona Memorial", "Diamond Head"],
      ["ʻIolani Palace", "Hanauma Bay", "Dole Plantation", "Polynesian Cultural Center|PCC", "Ala Moana Center|Ala Moana", "Pali Lookout|Nuʻuanu Pali"],
      ["Kualoa Ranch", "Duke statue|Duke Kahanamoku statue", "Aloha Tower", "Bishop Museum", "Kamehameha statue|King Kamehameha statue", "Byodo-In|Byodo-In Temple", "Royal Hawaiian Hotel|Pink Palace", "Mokoliʻi|Chinamans Hat", "Waimea Valley", "Honolulu Zoo", "Waikīkī Aquarium", "Punchbowl|National Memorial Cemetery of the Pacific", "USS Missouri|Battleship Missouri|Mighty Mo"],
      ["Makapuʻu Lighthouse", "Hālona Blowhole|blowhole", "Moana Surfrider", "Kaʻena Point", "Foster Botanical Garden", "Shangri La", "Queen Emma Summer Palace", "Kawaiahaʻo Church", "Hawaiʻi State Capitol|State Capitol", "Kapiʻolani Park", "Aloha Stadium", "International Market Place", "Lyon Arboretum", "Ulupō Heiau", "Hawaiʻi Theatre", "Hoʻomaluhia Botanical Garden"],
      ["Puʻu o Mahuka Heiau", "Kūkaniloko|birthstones", "Washington Place", "Mission Houses", "ʻIolani Barracks", "Kāneʻākī Heiau", "Liliʻuokalani Botanical Garden", "Hawaiʻi State Art Museum", "Honolulu Museum of Art", "Ala Wai Canal|Ala Wai", "Spitting Cave", "Pele's Chair", "Halona Point", "Kahuku Point", "Sacred Falls|Kaliuwaʻa", "Ko Olina Lagoons", "Hawaiʻi Convention Center", "Pacific Aviation Museum", "Bowfin|USS Bowfin", "Haleʻiwa Bridge|Rainbow Bridge", "Matsumoto Shave Ice"]
    ]
  },
  {
    q: "Name a fruit grown in Hawaiʻi",
    t: [
      ["Pineapple", "Coconut"],
      ["Mango", "Papaya", "Banana", "Lilikoʻi|passion fruit", "Guava", "Lychee|lichee|litchi"],
      ["Rambutan", "Starfruit|carambola", "Breadfruit|ʻulu", "Avocado", "Dragon fruit|pitaya", "Apple banana", "Macadamia|mac nut", "Noni", "Coffee cherry|coffee|Kona coffee", "Mountain apple|ʻōhiʻa ʻai"],
      ["Longan", "Pomelo|jabong", "Soursop|guanabana", "Cherimoya|atemoya", "Mangosteen", "Jackfruit", "Pohā|cape gooseberry", "Strawberry guava|waiawī", "ʻŌhelo berry|ʻōhelo", "Surinam cherry", "Lemon", "Lime", "Calamansi", "Tangerine", "Orange|Kona orange"],
      ["Abiu", "Jaboticaba", "Mamey sapote|sapote", "Egg fruit|canistel", "Wi|ambarella", "ʻĀkala|Hawaiian raspberry", "Rollinia", "Loquat", "Tamarind", "Kumquat", "Acerola", "Ice cream bean", "Durian", "Persimmon", "Fig", "Cacao", "Vanilla", "Miracle fruit", "Mulberry", "Sugarcane|kō", "White sapote", "Star apple|caimito", "Pulasan", "Langsat", "Pineapple guava|feijoa"]
    ]
  },
  {
    q: "Name a surf spot in Hawaiʻi",
    t: [
      ["Pipeline|Banzai Pipeline", "Waimea Bay|Waimea"],
      ["Sunset Beach|Sunset", "Jaws|Peʻahi", "Waikīkī", "Haleʻiwa"],
      ["Mākaha", "Honolua Bay|Honolua", "Off the Wall", "Backdoor", "Velzyland|V-Land", "Ala Moana Bowls|Bowls", "Rocky Point", "Laniakea|Lanis", "Queens", "Canoes", "Diamond Head", "Sandy Beach|Sandys"],
      ["Hoʻokipa", "Hanalei Bay|Hanalei", "Log Cabins", "Rockpiles", "Pūpūkea", "Chuns|Chuns Reef", "Kewalos", "Point Panic", "Makapuʻu", "Puaʻena Point", "Leftovers", "Gas Chambers", "Tunnels", "Māʻalaea", "Lahaina Harbor"],
      ["Himalayas", "Avalanche", "Turtle Bay|Kuilima", "Phantoms", "Second Reef", "Threes|Number Threes", "Publics", "Kaisers", "Tracks", "Pine Trees", "Banyans", "Honoliʻi", "Pākalas", "Mantokuji", "Ehukai", "Freshwater", "Yokohama", "Kalihiwai"]
    ]
  },
  {
    q: "Name a Hawaiian god, goddess or legendary figure",
    t: [
      ["Pele", "Māui"],
      ["Kāne", "Kū", "Lono", "Kanaloa", "Hiʻiaka|Hiiakaikapoliopele"],
      ["Laka", "Poliʻahu", "Kamapuaʻa", "Papa|Papahānaumoku", "Wākea", "Hina", "Menehune", "Haumea", "Nightmarchers|huakaʻi pō"],
      ["Kūʻula", "Kapo", "Nāmaka|Nāmakaokahaʻi", "Lilinoe", "Kamohoaliʻi", "Milu", "Kūkaʻilimoku", "Lohiʻau"],
      ["Kalaipāhoa", "Ukanipō", "Kanehekili", "Moʻoaliʻi", "Lāʻieikawai", "Kawelo", "Kahinaliʻi", "Waka", "Hāloa", "Kāneʻapua", "Pāʻao", "Kahaʻi", "Kahoʻāliʻi", "Ai-laʻau|Ailaau", "Moʻo|lizard", "Hinaikamalama", "ʻAukelenuiaʻikū"]
    ]
  },
  {
    q: "Name a valley in Hawaiʻi",
    t: [
      ["Waipiʻo|Waipio Valley", "ʻĪao|Iao Valley"],
      ["Mānoa", "Kalalau", "Waimea Valley|Waimea", "Kaʻaʻawa|Kaaawa Valley|Kualoa"],
      ["Pololū", "Mākua", "Nuʻuanu", "Hālawa", "Waiheʻe", "Kalihi", "Pālolo", "Moanalua", "Hanalei", "Kahana", "Haʻikū"],
      ["Waimanu", "Wailau", "Pelekunu", "Maunawili", "Mākaha", "Lumahaʻi", "Wainiha", "Honopū", "Nuʻalolo", "Kahakuloa", "Waikolu", "Waiāhole", "Waikāne", "Kīpahulu", "Kaupō Gap|Kaupō"],
      ["Honokāne", "Waikapū", "Olowalu", "Ukumehame", "Honokohau", "Hanakāpīʻai", "Hanakoa", "Kalawao", "Wailua", "Niu", "Kuliʻouʻou", "Aina Haina", "Waialae Iki", "Kamananui", "Hanapēpē", "Wailupe", "Kamilo Nui", "Kawainui"]
    ]
  },
  {
    q: "Name a national or state park in Hawaiʻi",
    t: [
      ["Hawaiʻi Volcanoes|Hawaii Volcanoes National Park|Volcanoes National Park|Volcanoes", "Haleakalā|Haleakala National Park"],
      ["Pearl Harbor National Memorial|Pearl Harbor|Valor in the Pacific", "Waimea Canyon State Park|Waimea Canyon", "Nā Pali Coast State Park|Na Pali", "ʻĪao Valley State Monument|Iao Valley", "Diamond Head State Monument|Diamond Head"],
      ["Puʻuhonua o Hōnaunau|Place of Refuge", "Papahānaumokuākea", "Kalaupapa", "Kaloko-Honokōhau", "Puʻukoholā Heiau", "ʻAkaka Falls State Park|Akaka Falls", "Kōkeʻe State Park|Kokee", "Hanauma Bay Nature Preserve|Hanauma Bay", "Waiʻānapanapa State Park|Waianapanapa", "Kealakekua Bay"],
      ["Ala Kahakai", "Kaʻena Point State Park|Kaena Point", "Mālaekahana", "Hāpuna|Hapuna Beach", "Wailua River State Park|Wailua River", "Lava Tree", "Polihale", "Mākena State Park|Big Beach|Makena", "Kahana Valley State Park|Kahana", "Kekaha Kai", "Kīholo", "Lapakahi", "Polipoli", "Sand Island", "MacKenzie"],
      ["Puʻu ʻUalakaʻa", "Nuʻuanu Pali State Wayside|Pali Lookout", "Keaīwa Heiau", "Hakalau Forest", "Kīlauea Point Refuge|Kilauea Point", "Hanalei Refuge", "James Campbell Refuge", "Kealia Pond", "Kanahā Pond", "Alakaʻi Wilderness", "Hāʻena State Park|Haena", "Kaumahina", "Puaʻa Kaʻa", "Waianae Kai", "Wahiawā Freshwater", "ʻAhupuaʻa ʻO Kahana", "Mauna Kea Ice Age Reserve", "Mālama Kī", "Wailoa River", "Hilo Bayfront"]
    ]
  },
  {
    q: "Name a waterfall in Hawaiʻi",
    t: [
      ["ʻAkaka Falls|Akaka", "Rainbow Falls|Waiānuenue"],
      ["Mānoa Falls|Manoa", "Waimoku Falls|Waimoku", "Wailua Falls|Wailua", "Twin Falls", "Waipiʻo Falls"],
      ["Hiʻilawe", "ʻŌpaekaʻa Falls|Opaekaa", "Waimea Falls", "Maunawili Falls", "Hanakāpīʻai Falls", "Kahuna Falls", "Upper Waikani|Three Bears", "Makahiku Falls", "Honokōhau Falls", "Waiʻaleʻale"],
      ["Papalaua", "Oloʻupena", "Lulumahu", "Jackass Ginger", "Likelike", "Kapena Falls", "Sacred Falls|Kaliuwaʻa", "Waipoʻo Falls|Waipoo", "Hoʻopiʻi Falls", "Kīpū Falls", "Uluwehi Falls|Secret Falls", "ʻUmaʻuma Falls|Umauma", "Peʻepeʻe Falls", "Haipuaʻena", "Kahiwa", "Puaʻa Kaʻa Falls", "Hanakoa Falls"],
      ["Waihīlau", "Alelele", "Waiʻilikahi", "Kolekole", "Hakalau Falls", "Kanealole", "Waikapuna", "Puohokamoa", "Hanawi", "Makamakaʻole", "Wailua Nui"]
    ]
  },
  {
    q: "Name a surfer from Hawaiʻi",
    t: [
      ["Duke Kahanamoku|Duke"],
      ["Eddie Aikau|Eddie", "Bethany Hamilton", "Carissa Moore", "John John Florence|John John", "Kai Lenny"],
      ["Andy Irons", "Bruce Irons", "Sunny Garcia", "Jamie OʻBrien", "Rell Sunn", "Laird Hamilton", "Makua Rothman", "Derek Ho", "Michael Ho", "Mason Ho", "Gerry Lopez", "Moana Jones Wong|Moana Jones"],
      ["Clyde Aikau", "Rabbit Kekai", "George Freeth", "Brian Keaulana", "Buffalo Keaulana", "Dane Kealoha", "Keala Kennelly", "Ezekiel Lau", "Coco Ho", "Seth Moniz", "Barry Kanaiaupuni", "Brock Little", "Kalani Robb", "Fred Patacchia"],
      ["Joey Cabell", "Ben Aipa", "Reno Abellira", "Larry Bertlemann", "Eddie Rothman", "Shawn Briley", "Billy Kemper", "Ian Walsh", "Shane Dorian", "Nathan Florence", "Ivan Florence", "Pancho Sullivan", "Myles Padaca", "Liam McNamara", "Wendell Aoki"]
    ]
  },
  {
    q: "Name a Pidgin word or phrase",
    t: [
      ["Da kine|dakine", "Brah|bruddah|braddah|bra|bradda", "Howzit"],
      ["Grindz|grinds", "Choke", "Shoots|shoot", "Pau hana", "Broke da mouth|broke the mouth|broke da mout", "Slippahs|slippers|slippas|rubbah slippahs", "Bumbye|bumbai"],
      ["Talk story", "Chicken skin", "Stink eye", "Li dat|lidat|l'dat|like dat", "Small kine", "Hamajang", "Rajah dat|roger dat", "Coconut wireless", "Chee hoo|cheehoo", "Hawaiian time", "Aunty|auntie", "Unko|uncle", "Mo bettah|mo betta|more better", "Garans|garans ballbarans|guarans", "Ho brah"],
      ["Kanak attack|kanaks", "Hanabata|hanabata days", "Irrah|irrahz", "Bachi", "Shishi", "Bocha|bocha time", "Chance 'em|chance um|chance em", "Bodda you|bodda you or wat", "Junk", "Cockaroach|cockaroached", "Geev um|geev 'em", "Try wait", "No can", "Nah nah nah", "Green bottles", "Mento", "Fut"],
      ["Bolo head", "Bambucha|banbucha", "Pilau", "Kolohe", "Pupule", "Kapakahi", "Hemo", "Tita", "Moke", "Menpachi eyes|mempachi eyes", "Laydahs|latahs|laters", "Ainokea|ai no kea|I no care", "Kay den|k den|okay den", "Sistah|sista", "Fo real kine", "Make die dead", "Lickens|lickins", "Kaukau tin|kau kau tin", "Stay go", "Whatevahs|whatevas"]
    ]
  },
  {
    q: "Name a Hawaiian greeting or phrase",
    t: [
      ["Aloha", "Mahalo"],
      ["Mele Kalikimaka", "Aloha kakahiaka", "E komo mai", "A hui hou", "Mahalo nui loa|mahalo nui", "Hauʻoli Makahiki Hou|hauoli makahiki hou"],
      ["Aloha au iā ʻoe|aloha au ia oe", "Hana hou", "ʻAʻole pilikia|aole pilikia", "Aloha nui loa", "Hauʻoli lā hānau|hauoli la hanau", "Pehea ʻoe|pehea oe", "Aloha ahiahi", "Mālama pono|malama pono|e malama pono"],
      ["Maikaʻi|maikai|maikaʻi nō", "Aloha awakea", "E kala mai|e kala mai iaʻu", "Ua mau ke ea o ka ʻāina i ka pono|ua mau ke ea", "Hoʻomaikaʻi|hoomaikai", "ʻO wai kou inoa|o wai kou inoa", "Pōmaikaʻi|pomaikai", "A hui hou kākou|a hui hou kakou", "Aloha ʻoe|aloha oe", "Hele mai", "Ke Akua pū|ke akua pu"],
      ["ʻAʻohe hana nui ke alu ʻia|aohe hana nui ke alu ia", "I ka wā ma mua, ka wā ma hope|i ka wa ma mua ka wa ma hope", "ʻIke aku, ʻike mai|ike aku ike mai", "He aliʻi ka ʻāina|he alii ka aina", "E ola mau ka ʻōlelo Hawaiʻi|e ola mau", "Holo mua|e holo mua", "Kūlia i ka nuʻu|kulia i ka nuu", "Aloha kekahi i kekahi", "Pehea kou lā|pehea kou la", "E kipa mai", "Ua ola loko i ke aloha|ua ola loko", "Lawe i ka maʻalea|lawe i ka maalea", "ʻAʻohe pau ka ʻike i ka hālau hoʻokahi|aohe pau ka ike", "Hoʻi hou|hoi hou", "Mahalo ke Akua"]
    ]
  },
  {
    q: "Name a color in Hawaiian",
    t: [
      ["ʻUlaʻula|ulaula|ʻula|ula"],
      ["Melemele", "ʻEleʻele|eleele", "Keʻokeʻo|keokeo"],
      ["ʻŌmaʻomaʻo|omaomao", "Uliuli", "Poni"],
      ["Polū|polu", "ʻAlani|alani", "ʻĀkala|akala", "Hinahina", "ʻŌlenalena|olenalena"],
      ["Mākuʻe|makue", "Kea", "Kalakoa", "Lenalena", "ʻĀhinahina|ahinahina", "Uli", "Hiwa", "Pāʻele|paele"]
    ]
  },
  {
    q: "Name a body part in Hawaiian",
    t: [
      ["ʻŌkole|okole"],
      ["ʻŌpū|opu", "Lima", "Wāwae|wawae", "Maka", "Ihu", "Puʻuwai|puuwai"],
      ["Poʻo|poo", "Waha", "Niho", "Lauoho", "Pepeiao", "Naʻau|naau", "Kua"],
      ["Kuli", "ʻĀʻī|ai", "Umauma", "Manamana lima|manamana", "Papālina|papalina", "Lehelehe", "Alelo", "Poʻohiwi|poohiwi", "Iwi", "Piko", "Lae"],
      ["Kuʻemaka|kuemaka", "Lihilihi", "ʻAuwae|auwae", "Kuʻekuʻe|kuekue|kuʻekuʻe lima", "Ate", "Akemāmā|akemama", "Kikala", "Manamana wāwae|manamana wawae", "Poho lima", "Kuʻekuʻe wāwae|kuekue wawae", "Maiʻuʻu|maiuu"]
    ]
  },
  {
    q: "Name a Hawaiian instrument or hula implement",
    t: [
      ["ʻUkulele|ukulele|uke"],
      ["Ipu|gourd drum", "Steel guitar|kīkā kila|kika kila", "Slack key guitar|slack key|kī hōʻalu|ki hoalu", "Pahu|drum", "Pū|conch|conch shell"],
      ["ʻUliʻuli|uliuli|feather gourd rattle", "Pūʻili|puili|bamboo rattle", "Kālaʻau|kalaau|rhythm sticks", "ʻIliʻili|iliili|stones|pebbles", "Ipu heke|double gourd"],
      ["ʻOhe hano ihu|ohe hano ihu|nose flute", "ʻUkēkē|ukeke|musical bow", "Pūniu|puniu|knee drum", "Pahu heiau", "Kāʻekeʻeke|kaekeeke|bamboo pipes|stamping tubes", "Kūpeʻe|kupee|anklets"],
      ["ʻŪlili|ulili|gourd whirligig", "Niau kani|jaw harp", "Hōkiokio|hokiokio|gourd whistle", "Kīkā|kika|guitar", "Bass|upright bass|washtub bass", "Taropatch|taro patch fiddle", "Pū ʻohe|pu ohe|bamboo trumpet"]
    ]
  },
  {
    q: "Name a holiday, festival or celebration in Hawaiʻi",
    t: [
      ["Aloha Festivals|Aloha Week", "Merrie Monarch|Merrie Monarch Festival"],
      ["Lei Day|May Day", "King Kamehameha Day|Kamehameha Day", "Prince Kūhiō Day|Kuhio Day", "Statehood Day|Admission Day|Admissions Day", "Makahiki"],
      ["Bon dance|Obon|Bon festival|bon odori", "Lantern Floating|Toro nagashi", "Girls' Day|Hinamatsuri", "Boys' Day|Kodomo no hi|Childrens Day", "Chinese New Year|Lunar New Year", "Honolulu Festival", "Punahou Carnival", "Kona Coffee Festival|Kona Coffee Cultural Festival", "Hawaiʻi Food and Wine Festival|Food and Wine Festival"],
      ["Narcissus Festival", "Okinawan Festival", "Prince Lot Hula Festival|Prince Lot", "Queen Liliʻuokalani Keiki Hula|Keiki Hula", "King Kamehameha Hula Competition", "Pan-Pacific Festival|Pan Pacific Festival", "Duke's OceanFest|Duke Kahanamoku OceanFest|OceanFest", "Made in Hawaiʻi Festival|Made in Hawaii Festival", "Hawaiʻi International Film Festival|HIFF", "ʻUkulele Festival|International Ukulele Festival", "Slack Key Festival|Slack Key Guitar Festival", "Lā Kūʻokoʻa|La Kuokoa|Hawaiian Independence Day", "Lā Hoʻihoʻi Ea|La Hoihoi Ea|Sovereignty Restoration Day", "Kamehameha Day Parade|Floral Parade"],
      ["Ka Hae Hawaiʻi Day|Hawaiian Flag Day", "Queen Liliʻuokalani's Birthday|Liliuokalani Day", "Eō e Emalani|Emalani Festival", "Hāmākua Sugar Days|Sugar Days", "Kōloa Plantation Days|Koloa Plantation Days", "Lānaʻi Pineapple Festival|Pineapple Festival", "Mokihana Festival|Kauai Mokihana Festival", "Heiva I Kauaʻi|Heiva", "Kaʻū Coffee Festival|Kau Coffee Festival", "Ka Hula Piko|Molokai Ka Hula Piko", "Hoʻokuʻikahi|Hookuikahi", "Korean Festival", "Waimea Cherry Blossom Festival|Cherry Blossom Festival", "Mochitsuki|mochi pounding", "Kauaʻi Chocolate and Coffee Festival", "Hawaiʻi Island Festival of Birds", "Rizal Day", "Flores de Mayo|Santacruzan"]
    ]
  },
  {
    q: "Name an ethnic group that shaped local culture in Hawaiʻi",
    t: [
      ["Native Hawaiian|Hawaiian|Kanaka Maoli|Kānaka", "Japanese"],
      ["Chinese", "Filipino", "Portuguese", "Korean", "Samoan"],
      ["Okinawan|Uchinanchu", "Puerto Rican|Borinkee|Boricua", "Tongan", "Haole|Caucasian", "Vietnamese", "Micronesian"],
      ["Chuukese", "Marshallese", "Tahitian", "Thai", "Laotian", "Spanish", "African American|Black", "Mexican|vaquero", "Ilocano"],
      ["Visayan|Bisaya", "Pohnpeian", "Kosraean", "Palauan", "Yapese", "Norwegian", "German", "Russian", "Fijian", "Māori|Maori", "Azorean|Madeiran", "Cantonese|Punti", "Hakka", "Tagalog", "Marquesan", "Gilbertese|I-Kiribati", "Tuvaluan", "Rotuman", "Cape Verdean", "Scottish"]
    ]
  },
  {
    q: "Name a crop or industry from Hawaiʻi's history",
    t: [
      ["Sugar|sugarcane|sugar cane", "Pineapple"],
      ["Tourism", "Coffee|Kona coffee", "Taro|kalo", "Macadamia nuts|mac nuts|macadamia", "Whaling"],
      ["Ranching|cattle|paniolo", "Sandalwood|ʻiliahi|iliahi", "Military|defense", "Rice", "Fishing|tuna|aku", "Papaya", "Fishponds|loko iʻa|loko ia", "Bananas|banana"],
      ["Seed corn|seed crops|GMO corn", "Cacao|chocolate", "Flowers|orchids|anthurium|cut flowers", "Ginger", "Salt|paʻakai|Hawaiian salt", "Cotton", "Tobacco", "Vanilla", "Honey|bees|beekeeping", "Tea", "Dairy", "Sweet potato|ʻuala|uala", "Breadfruit|ʻulu|ulu"],
      ["Pulu|tree fern fiber", "Rubber|Nāhiku rubber", "Guano", "Wheat", "Potatoes|Kula potatoes|Irish potatoes", "Sisal", "Hides|tallow", "ʻAwa|kava|awa", "Noni", "Silk", "Lumber|koa logging", "Canning|cannery", "Rum|distilling", "Pineapple canning|Dole cannery", "Algae|spirulina"]
    ]
  },
  {
    q: "Name something connected to Polynesian voyaging",
    t: [
      ["Hōkūleʻa|hokulea", "Canoe|waʻa|wa'a|voyaging canoe"],
      ["Wayfinding|navigation|star navigation|celestial navigation", "Mau Piailug|Mau|Papa Mau", "Nainoa Thompson|Nainoa", "Tahiti", "Stars|hōkū|hoku"],
      ["Polynesian Voyaging Society|PVS", "Eddie Aikau", "Hikianalia", "Star compass", "Double-hulled canoe|kaulua", "Outrigger|ama", "Marquesas", "Swells|ocean swells", "Kahiki"],
      ["Hawaiʻiloa|hawaiiloa", "Makaliʻi|makalii", "Mālama Honua|malama honua", "Kealaikahiki", "Hōkūpaʻa|hokupaa|North Star|Polaris", "Moananuiākea|moananuiakea", "Ben Finney", "Herb Kāne|Herb Kane|Herb Kawainui Kane", "Raʻiatea|Raiatea", "Hoe uli|steering paddle", "Crab claw sail|sail|lā"],
      ["Alingano Maisu", "Moʻokiha o Piʻilani|mookiha", "Nāmāhoe|namahoe", "Iosepa", "Satawal", "Taputapuātea|taputapuatea", "Kālepa Baybayan|Kalepa Baybayan", "Bruce Blankenfeld", "Chad Baybayan", "Shorty Bertelmann", "Clay Bertelmann", "Hōkūleʻa 1976|1976 voyage", "Makaliʻi constellation|Pleiades", "Hānaiakamalama|Southern Cross", "Manaiakalani"]
    ]
  },
  {
    q: "Name a sporting event held in Hawaiʻi",
    t: [
      ["Ironman|Ironman World Championship|Kona Ironman", "Pipe Masters|Pipeline Masters|Billabong Pipe Masters"],
      ["Honolulu Marathon", "The Eddie|Eddie Aikau|Eddie Aikau Invitational", "Sony Open|Sony Open in Hawaii", "Hawaiʻi Bowl|Hawaii Bowl", "Triple Crown of Surfing|Vans Triple Crown|Triple Crown", "Pro Bowl"],
      ["Maui Invitational", "Molokaʻi Hoe|Molokai Hoe", "Nā Wahine O Ke Kai|Na Wahine O Ke Kai", "The Sentry|Sentry Tournament of Champions|Tournament of Champions", "Diamond Head Classic", "Great Aloha Run", "Haleʻiwa Pro|Hawaiian Pro|Haleiwa Pro", "Sunset Pro|Vans World Cup|World Cup of Surfing", "Rainbow Classic"],
      ["Molokaʻi 2 Oʻahu|M2O|Molokai 2 Oahu", "Queen Liliʻuokalani Canoe Race|Liliuokalani Canoe Race", "Xterra|Xterra World Championship", "Kauaʻi Marathon|Kauai Marathon", "Ironman 70.3 Honu|Honu Half|Honu 70.3", "Duke's OceanFest|OceanFest", "Parker Ranch Rodeo|Fourth of July Rodeo", "Hula Bowl", "Mitsubishi Electric Championship|Hualalai Championship", "Transpac|Transpacific Yacht Race"],
      ["Lotte Championship|LPGA Lotte", "Hawaiian International Billfish Tournament|HIBT", "Big Island International Marathon", "Run to the Sun", "Waikīkī Roughwater Swim|Roughwater Swim", "Hanalei Bay Swim Challenge", "Kaʻū Coffee Trail Run", "Great Waikoloa Rubber Duckie Race|Rubber Duckie Race", "Molokaʻi Holokai|Maui to Molokai Challenge", "Kona Coffee Half Marathon", "Aloha Fun Ride", "Ford Island Bridge Run", "Turkey Trot"]
    ]
  },
  {
    q: "Name a pro athlete from Hawaiʻi (not a surfer)",
    t: [
      ["Marcus Mariota|Mariota", "Tua Tagovailoa|Tua|Tagovailoa"],
      ["Shane Victorino|Victorino|Flyin Hawaiian", "Max Holloway|Holloway", "BJ Penn|B.J. Penn", "Manti Teʻo|Manti Te'o|Teo", "Michelle Wie|Wie|Michelle Wie West", "Akebono|Chad Rowan"],
      ["Kurt Suzuki|Suzuki", "Kolten Wong", "Konishiki|Salevaa Atisanoe", "Musashimaru|Fiamalu Penitani", "DeForest Buckner|Buckner", "Olin Kreutz|Kreutz", "Benny Agbayani|Agbayani", "Bryan Clay", "Isiah Kiner-Falefa|IKF|Kiner-Falefa"],
      ["Sid Fernandez|El Sid", "Ron Darling", "Takamiyama|Jesse Kuhaulua", "Kaʻimi Fairbairn|Kaimi Fairbairn|Fairbairn", "Max Unger|Unger", "Tyson Alualu|Alualu", "Jesse Sapolu|Sapolu", "Russ Francis", "Mosi Tatupu|Tatupu", "Dominic Raiola|Raiola", "Kirby Yates", "Mike Lum", "Lenn Sakata|Sakata", "Brad Tavares|Tavares", "Clay Stanley", "Kila Kaʻaihue|Kila Kaaihue|Kaaihue", "Natasha Kai"],
      ["Mark Tuinei|Tuinei", "Kurt Gouveia|Gouveia", "Ashley Lelie|Lelie", "Chad Owens", "Kimo von Oelhoffen|von Oelhoffen", "Maʻa Tanuvasa|Maa Tanuvasa|Tanuvasa", "Al Harris", "Samson Satele|Satele", "Charlie Hough|Hough", "Tyler Yates", "Joey Meyer", "Kamalei Correa", "Kamu Grugier-Hill|Grugier-Hill", "Wayne Hunter", "Itula Mili|Mili", "Chris Naeole|Naeole", "Adrian Murrell|Murrell", "Shawn Lauvao|Lauvao", "Kealoha Pilares|Pilares", "Rich Miano|Miano", "Yancy Medeiros", "Kani Kauahi", "Vince Manuawai|Manuawai", "Hauʻoli Kikaha|Hauoli Kikaha|Kikaha", "Robyn Ah Mow|Robyn Ah Mow-Santos"]
    ]
  },
  {
    q: "Name something about University of Hawaiʻi sports",
    t: [
      ["Rainbow Warriors|Warriors", "Rainbow Wahine|Wahine"],
      ["Aloha Stadium", "Stan Sheriff Center|Stan Sheriff|SSC", "Colt Brennan|Brennan", "Sugar Bowl", "Volleyball|Wahine volleyball"],
      ["June Jones", "Timmy Chang", "Dave Shoji|Shoji", "Bows|Rainbows", "Les Murakami Stadium|Murakami Stadium", "Ching Complex|Clarence T.C. Ching|Ching Field", "Nick Rolovich|Rolovich|Rolo", "Hawaiʻi Bowl|Hawaii Bowl", "Run and shoot"],
      ["Vili|Vili the Warrior", "Davone Bess|Bess", "Haʻa|haa", "Riley Wallace", "Rainbow Classic", "Jason Rivers", "Charlie Wade", "Robyn Ah Mow|Ah Mow", "Ashley Lelie", "Mike Wilton", "Laura Beeman", "Men's volleyball title|NCAA volleyball title|back to back titles", "Bob Wagner", "Dick Tomey"],
      ["Les Murakami", "Rich Miano", "Ryan Grice-Mullen", "Fab Five|Fabulous Five", "Bobby Nash", "Larry Price", "Mark Tuinei", "Klum Gym|Klum Gymnasium", "Cooke Field", "Duke Kahanamoku Aquatic Complex|Duke pool", "Waipiʻo Peninsula Soccer Stadium|Waipio", "Rainbow Wahine Softball Stadium", "Ken Niumatalolo"]
    ]
  },
  {
    q: "Name a high school in Hawaiʻi",
    t: [
      ["Punahou", "Kamehameha|Kamehameha Schools|Kams|Kamehameha Kapālama|Kapalama"],
      ["Saint Louis|St Louis|St. Louis", "ʻIolani|Iolani", "Kahuku", "Mililani", "Farrington"],
      ["Roosevelt", "McKinley", "Kalani", "Kaiser", "Moanalua", "Castle", "Kailua", "Kaimukī|Kaimuki", "Leilehua", "Waipahu", "Campbell", "Damien", "Mid-Pacific|Mid Pac|MidPac", "Hilo High|Hilo", "Baldwin", "Maui High"],
      ["Kapolei", "Waiʻanae|Waianae", "Nānākuli|Nanakuli", "Radford", "ʻAiea|Aiea", "Pearl City", "Kalāheo|Kalaheo", "Waialua", "Sacred Hearts|Sacred Hearts Academy", "Saint Andrew's Priory|Priory|St Andrews", "Maryknoll", "Hawaiʻi Baptist Academy|HBA", "Lahainaluna", "King Kekaulike", "Kealakehe", "Konawaena", "Waiākea|Waiakea", "Kapaʻa|Kapaa", "Kauaʻi High|Kauai High", "Hawaiʻi Preparatory Academy|HPA|Hawaii Prep", "Seabury Hall", "Kamehameha Maui", "Kamehameha Hawaiʻi|Kamehameha Hawaii|Kamehameha Keaʻau", "Pac-Five|Pac Five"],
      ["Honokaʻa|Honokaa", "Kohala", "Kaʻū|Kau", "Pāhoa|Pahoa", "Keaʻau|Keaau", "Waimea High", "Molokaʻi High|Molokai", "Lānaʻi High|Lanai", "Island Pacific Academy|IPA", "Le Jardin|Le Jardin Academy", "Hanalani", "Hawaiian Mission Academy", "Olomana", "Kanu o ka ʻĀina|Kanu", "Hālau Kū Māna|Halau Ku Mana", "Kua o ka Lā|Kua o ka La", "Parker School", "Saint Joseph|St Joseph", "Island School", "Maui Preparatory Academy|Maui Prep", "Saint Anthony|St Anthony", "Hāna|Hana High", "Hakipuʻu Learning Center|Hakipuu"]
    ]
  },
  {
    q: "Name a restaurant or food spot in Hawaiʻi",
    t: [
      ["Zippy's|Zippys", "L&L|L&L Hawaiian Barbecue|L and L|L&L Drive-Inn"],
      ["Leonard's|Leonard's Bakery|Leonards", "Rainbow Drive-In|Rainbow Drive In", "Matsumoto|Matsumoto Shave Ice", "Giovanni's|Giovanni's Shrimp Truck|Giovannis", "Ted's Bakery|Teds"],
      ["Helena's|Helena's Hawaiian Food", "Liliha Bakery|Liliha", "Ono Seafood", "Duke's|Duke's Waikiki", "Marukame|Marukame Udon", "Cafe 100", "Mama's Fish House|Mamas Fish House", "Highway Inn", "Side Street Inn|Side Street", "Kono's|Konos", "Island Snow", "Waiola|Waiola Shave Ice", "Kamehameha Bakery", "Yummy|Yummy Korean BBQ", "Teddy's|Teddy's Bigger Burgers"],
      ["Nico's|Nico's Pier 38|Nicos", "Fort Ruger Market|Ruger Market", "Hamura Saimin|Hamura's|Hamuras", "Puka Dog", "Tanioka's|Taniokas", "Alicia's Market|Alicias", "Fukuya", "Pioneer Saloon", "Ken's House of Pancakes|Ken's", "Tex Drive In|Tex", "Pipeline Bakeshop|Pipeline Bakery", "Kahuku shrimp truck|Fumi's|Romy's|Kahuku shrimp", "Uncle Clay's|Uncle Clay's House of Pure Aloha", "Masa & Joyce|Masa and Joyce", "Kakaʻako Kitchen|Kakaako Kitchen", "Big City Diner", "Mitsu-Ken|Mitsuken", "Shimazu|Shimazu Shave Ice", "Ige's|Iges"],
      ["Waiāhole Poi Factory|Waiahole Poi Factory", "Sugoi|Sugoi Bistro", "Kahai Street Kitchen", "Hawaiian Style Cafe", "Tamashiro Market", "Fatboy's|Fatboys", "Ethel's Grill|Ethels", "Sam Sato's|Sam Satos", "Komoda|Komoda Store|Komoda Bakery", "Two Ladies Kitchen", "Kanemitsu Bakery|Kanemitsu|Molokai hot bread", "Cafe Pesto", "Da Poke Shack", "Nisshodo|Nisshodo Candy", "Ono Hawaiian Foods", "Mitsuba|Mitsuba Delicatessen", "Kim Chee II|Kim Chee 2", "Sing Cheong Yuan|Sing Cheong", "Royal Kitchen", "Gulick Delicatessen|Gulick Deli", "Kaimukī Superette|Kaimuki Superette"]
    ]
  },
  {
    q: "Name a shave ice flavor or topping",
    t: [
      ["Strawberry", "Rainbow"],
      ["Li hing mui|li hing", "Ice cream|vanilla ice cream|ice cream bottom", "Mochi|mochi balls", "Lilikoʻi|lilikoi|passion fruit", "Blue raspberry|blue vanilla|blue", "Snow cap|condensed milk|sweetened condensed milk", "Coconut"],
      ["Azuki|azuki beans|adzuki|red bean|sweet bean", "Guava", "Lychee|lichee|litchi", "Mango", "Pineapple", "Cherry", "Grape", "Haupia", "Banana", "POG|passion orange guava"],
      ["Lemon-lime|lemon lime", "Root beer", "Cotton candy", "Bubblegum|bubble gum", "Tiger's blood|tigers blood", "Watermelon", "Green tea|matcha", "Ume|plum|li hing plum", "Dragon fruit|pitaya", "Kiwi", "Orange", "Lime", "Lemon"],
      ["Ube", "Kona coffee|coffee", "Pickled mango|pickle mango", "Yuzu", "Calamansi|kalamansi", "Taro|kalo", "Boba|tapioca", "Chocolate", "Kinako", "Hi-Chew", "Vanilla", "Creamsicle", "Mochi crunch|arare", "Gummy bears|gummies", "Leche flan", "Hibiscus", "Honey", "Rose", "Sarsaparilla"]
    ]
  },
  {
    q: "Name a crack seed or local snack",
    t: [
      ["Li hing mui|li hing", "Arare|kakimochi|mochi crunch"],
      ["Maui onion chips|Maui chips|Kitch'n Cook'd", "Saloon pilot|saloon pilot crackers", "Rock salt plum", "Li hing mango|seedless li hing mango", "Macadamia nuts|mac nuts|macnuts", "Furikake chex|furikake mix|furikake popcorn"],
      ["Sweet sour mango", "Lemon peel|li hing lemon peel", "Dried cuttlefish|cuttlefish|ika|dried squid|shredded squid", "Shortbread cookies|shortbread", "Taro chips", "Chocolate macadamia nuts|mac nut chocolates", "Hurricane popcorn", "Boiled peanuts", "Pickled mango"],
      ["Wet li hing mango|wet mango", "See mui", "Cherry seed", "Sweet ginger|ginger", "Senbei|sembei", "Iso peanuts", "Coconut candy", "Sweet sour prune|li hing prune", "Dried aku", "Teri beef jerky|beef jerky", "Dried ʻōpae|dried opae|dried shrimp", "Korean seaweed|nori|kim", "Okaki"],
      ["Li hing gummy bears|li hing gummies", "Rock salt lemon", "Li hing apple|apple li hing", "Pickled pineapple|li hing pineapple", "Hawaiian salt|paʻakai|alaea salt", "Wet lemon peel", "Seedless prune", "Arare popcorn|kakimochi popcorn", "Ginger candy", "Sweet sour cherry", "Coco puffs", "Shrimp chips", "Ika jerky|squid jerky", "Ahi jerky", "Ogo|limu ogo|pickled ogo", "Dried persimmon|hoshigaki", "Kanten", "Okazu"]
    ]
  },
  {
    q: "Name a brand or product made in Hawaiʻi",
    t: [
      ["Hawaiian Sun", "Kona coffee"],
      ["Kona Brewing|Kona Big Wave|Big Wave|Longboard", "Big Island Candies", "Hawaiian Host|Hawaiian Host chocolates", "Aloha Shoyu", "Mauna Loa|Mauna Loa macadamia", "Hawaiian Airlines", "Maui Style chips|Maui Style"],
      ["Diamond Bakery|Diamond Bakery crackers", "Crazy Shirts", "Hilo Hattie", "Local Motion", "Kauaʻi Kookie|Kauai Kookie", "Noh Foods|Noh", "Lion Coffee", "Honolulu Cookie Company|Honolulu Cookie", "Maui Brewing|Maui Brewing Co", "Hawaiian Springs", "ABC Stores|ABC", "Hawaiian Kettle chips|Hawaiian chips", "Kitch'n Cook'd|Kitchn Cookd"],
      ["Reyn Spooner|Reyn's|Reyns", "Kahala|Kahala shirts", "Sig Zane|Sig Zane Designs", "Ola Brew", "Waialua Chocolate|Waialua", "Mānoa Chocolate|Manoa Chocolate", "Hawaiian Vintage Chocolate", "Shaka Tea", "Ono Pops", "Aloha Maid", "Maui Gold|Maui Gold pineapple", "Kauaʻi Coffee|Kauai Coffee", "Kō Hana|Ko Hana|Ko Hana Rum", "Ocean Vodka", "Honolulu Beerworks", "Lanikai Brewing"],
      ["Kaʻū coffee|Kau coffee", "Volcano Island Honey", "Aliʻi Kula Lavender|Alii Kula Lavender", "Maui Wine", "Island Princess", "Hāmākua Mushrooms|Hamakua Mushrooms", "Kahuku Farms", "Waialua Soda Works|Waialua Soda", "Hilo Homemade Ice Cream", "Lappert's|Lapperts", "Tropical Dreams", "Big Island Bees", "Love's Bakery|Loves Bakery", "Meadow Gold|Meadow Gold Hawaii", "Aloha Tofu", "Yick Lung", "Tutuvi", "Kona Red", "Molokaʻi Sea Salt|Molokai salt"]
    ]
  },
  {
    q: "Name a movie or TV show set or filmed in Hawaiʻi",
    t: [
      ["Hawaii Five-0|Hawaii Five-O|Five-0|Five O", "Lilo & Stitch|Lilo and Stitch|Stitch"],
      ["Jurassic Park", "Lost", "50 First Dates|Fifty First Dates", "Blue Crush", "Magnum P.I.|Magnum PI|Magnum", "The White Lotus|White Lotus", "Forgetting Sarah Marshall"],
      ["Blue Hawaii", "The Descendants|Descendants", "Pearl Harbor", "From Here to Eternity", "Soul Surfer", "Dog the Bounty Hunter", "Jumanji|Jumanji Welcome to the Jungle", "Raiders of the Lost Ark|Raiders", "Kong: Skull Island|Kong Skull Island", "Chief of War", "Just Go With It", "Jurassic World", "Tropic Thunder", "Godzilla", "Aloha"],
      ["North Shore", "Tora! Tora! Tora!|Tora Tora Tora", "South Pacific", "Hawaii (1966)|Hawaii", "Six Days Seven Nights|Six Days, Seven Nights", "Pirates of the Caribbean: On Stranger Tides|On Stranger Tides", "Battleship", "Catching Fire|Hunger Games Catching Fire", "Waterworld", "Hawaiian Eye", "Snakes on a Plane", "Gilligan's Island", "Paradise, Hawaiian Style|Paradise Hawaiian Style", "Baywatch Hawaii", "Doogie Kameāloha|Doogie Kamealoha", "Princess Kaiulani"],
      ["Rescue: HI-Surf|Rescue HI-Surf|Rescue Hi Surf", "The Byrds of Paradise|Byrds of Paradise", "Picture Bride", "Molokai: The Story of Father Damien|Molokai", "King Kong (1976)|King Kong", "Donovan's Reef", "Gidget Goes Hawaiian", "Aloha from Hawaii|Elvis Aloha from Hawaii", "Honeymoon in Vegas", "A Perfect Getaway", "Kumu Hina", "Hawaii's Last Queen", "Waikiki Wedding", "Ride the Wild Surf", "Da Braddahs", "Hawaiian: The Legend of Eddie Aikau|Legend of Eddie Aikau", "Kona Coast"]
    ]
  },
  {
    q: "Name a musician or band from Hawaiʻi",
    t: [
      ["Israel Kamakawiwoʻole|Iz|Bruddah Iz|Israel Kamakawiwoole", "Bruno Mars"],
      ["Jack Johnson", "Don Ho", "Jake Shimabukuro", "Gabby Pahinui", "Kealiʻi Reichel|Kealii Reichel", "Kalapana", "Brothers Cazimero|Cazimero", "Makaha Sons|Mākaha Sons"],
      ["Hapa", "Kolohe Kai", "Josh Tatofi", "Maoli", "Ekolu", "Three Plus", "Natural Vibrations|Natural Vibes", "Cecilio & Kapono|Cecilio and Kapono|C&K", "Henry Kapono", "Kapena", "Fiji", "Amy Hānaialiʻi|Amy Hanaialii|Amy Hanaialii Gilliom", "Raiatea Helm", "Hoʻokena|Hookena", "Ledward Kaʻapana|Led Kaapana|Ledward Kaapana", "Dennis Kamakahi", "Genoa Keawe|Aunty Genoa", "Alfred Apaka", "Sudden Rush", "Nā Leo Pilimehana|Na Leo", "Willie K", "Keola Beamer", "Kalani Peʻa|Kalani Pea", "Anuhea", "The Green", "Paula Fuga"],
      ["Bruddah Waltah", "Manaʻo Company|Manao Company", "Kaʻau Crater Boys|Kaau Crater Boys", "Hawaiian Style Band", "Moe Keale", "Ray Kāne|Ray Kane", "Sonny Chillingworth", "Kahauanu Lake", "Ernie Cruz Jr", "Danny Kaleikini", "Kuana Torres Kahele|Kuana", "Kamakakēhau Fernandez|Kamakakehau", "Mark Yamanaka", "Lehua Kalima", "Nāpua Greig|Napua Greig", "Kimié Miner|Kimie Miner", "Sean Naʻauao|Sean Naauao", "Olomana", "Sunday Mānoa|Sunday Manoa", "Peter Moon|Peter Moon Band", "Kainani Kahaunaele", "Sons of Hawaii", "Brother Noland", "Teresa Bright"],
      ["Lena Machado", "Charles E. King|Charles King", "Queen Liliʻuokalani|Liliuokalani", "King Kalākaua|Kalakaua", "Edith Kanakaʻole|Aunty Edith|Edith Kanakaole", "George Kahumoku Jr|George Kahumoku", "Cyril Pahinui", "Martin Pahinui", "Bla Pahinui", "Ozzie Kotani", "Palani Vaughan", "Jerry Santos", "Hui ʻOhana|Hui Ohana", "Robert Cazimero", "Roland Cazimero", "Nina Keali'iwahamana|Nina Kealiiwahamana", "Bill Aliʻiloa Lincoln|Bill Lincoln", "Johnny Noble", "Sol Hoʻopiʻi|Sol Hoopii", "Joseph Kekuku|Kekuku", "Alice Namakelua|Aunty Alice Namakelua", "Pekelo", "Tavana"]
    ]
  },
  {
    q: "Name a word you'd hear at a hula hālau",
    t: [
      ["Hula", "Kumu|kumu hula"],
      ["Hālau|halau", "Kahiko", "ʻAuana|auana", "Mele", "Oli|chant", "Lei"],
      ["Kāholo|kaholo", "Hela", "ʻAmi|ami", "ʻUwehe|uwehe", "Pāʻū|pau skirt", "Haumāna|haumana|students", "Ipu", "Merrie Monarch", "Kāhea|kahea", "Hoʻopaʻa|hoopaa", "ʻŌlapa|olapa|dancers"],
      ["Kaʻo|kao", "Lele", "Kuʻi|kui", "Hula noho|noho", "ʻŪniki|uniki|graduation", "Kūpeʻe|kupee", "Lei poʻo|lei poo", "Kaona", "Hoʻi|hoi|exit dance", "Kaʻi|kai|entrance dance", "Kuahu|altar", "Laka", "Mākaukau|makaukau|ready"],
      ["Kalākaua step|kalakaua", "Huli", "Kāwelu|kawelu", "Mele inoa", "Mele kāhea|mele kahea", "Mele komo", "Hula pahu", "Hula kiʻi|hula kii|puppet hula", "Hula pūʻili|hula puili", "Hula ʻulīʻulī|hula uliuli", "Hula kālaʻau|hula kalaau", "Hula ʻiliʻili|hula iliili", "Hoʻokupu|hookupu", "Kapu aloha"]
    ]
  },
  {
    q: "Name a kind of lei",
    t: [
      ["Plumeria", "Orchid"],
      ["Pīkake|pikake|jasmine", "Tuberose", "Maile", "Ti leaf|kī|ti", "Kukui nut|kukui", "Carnation"],
      ["Pakalana", "ʻIlima|ilima", "Puakenikeni", "Crown flower|pua kalaunu", "Lehua|ʻōhiʻa lehua|ohia lehua", "Hala|pandanus", "Ginger|ʻawapuhi|white ginger", "Shell|shell lei|shells", "Candy|candy lei", "Money|money lei", "Ribbon|ribbon lei", "Feather|feather lei|lei hulu"],
      ["Mokihana", "Lokelani", "Kaunaʻoa|kaunaoa", "Hinahina", "Pūpū Niʻihau|Niihau shell|pupu niihau", "Lauaʻe|lauae", "Palapalai", "Bougainvillea", "Stephanotis", "Kiele|gardenia", "Seed|seed lei", "Haku|haku lei", "Kui|kui lei", "Wili|wili lei", "Hili|hili lei", "Humuhumu", "ʻŌhai aliʻi|ohai alii"],
      ["Māmane|mamane", "ʻAʻaliʻi|aalii", "Lehua mamo", "Kupukupu|kupukupu fern", "ʻUkiʻuki|ukiuki", "Halapepe", "Pua aloalo|hibiscus", "Akulikuli", "Wiliwili|wiliwili seed", "Mānele|manele|soapberry", "Kukui blossom", "ʻŌhelo|ohelo", "Lei niho palaoa|niho palaoa", "Makaloa"]
    ]
  },
  {
    q: "Name a road, street or highway on Oʻahu",
    t: [
      ["H-1|H1|H-1 Freeway|Lunalilo Freeway", "Kalākaua Avenue|Kalakaua|Kalakaua Ave"],
      ["Pali Highway|Pali", "Kamehameha Highway|Kam Highway|Kam Hwy", "Ala Moana Boulevard|Ala Moana Blvd", "King Street|King St", "Kapiʻolani Boulevard|Kapiolani|Kapiolani Blvd", "Likelike Highway|Likelike", "H-3|H3"],
      ["H-2|H2", "Beretania Street|Beretania", "Kūhiō Avenue|Kuhio Ave|Kuhio", "Nimitz Highway|Nimitz", "Farrington Highway|Farrington", "Kalanianaʻole Highway|Kalanianaole|Kal Hwy", "Moanalua Freeway|Moanalua Fwy", "Keʻeaumoku Street|Keeaumoku", "University Avenue|University Ave", "Waiʻalae Avenue|Waialae Ave", "Kapahulu Avenue|Kapahulu", "Ward Avenue|Ward Ave", "Dillingham Boulevard|Dillingham", "Fort Weaver Road|Fort Weaver", "Kunia Road|Kunia", "Kahekili Highway|Kahekili", "Zipper lane|zipper"],
      ["Tantalus Drive|Tantalus", "Round Top Drive|Round Top", "Monsarrat Avenue|Monsarrat", "Piʻikoi Street|Piikoi", "Punchbowl Street", "Bishop Street", "Fort Street Mall|Fort Street", "Nuʻuanu Avenue|Nuuanu Ave", "McCully Street", "Hotel Street", "Maunakea Street|Maunakea", "Liliha Street", "School Street", "Vineyard Boulevard|Vineyard", "Wilder Avenue|Wilder", "Kāhala Avenue|Kahala Ave", "Diamond Head Road", "Lewers Street|Lewers", "Salt Lake Boulevard|Salt Lake Blvd", "Kamehameha IV Road", "Kalihi Street", "Sand Island Access Road", "Wilson Tunnel", "Pensacola Street|Pensacola", "Koko Head Avenue", "Kīlauea Avenue|Kilauea Ave", "Kaheka Street|Kaheka", "Isenberg Street|Isenberg", "H-201|Interstate H-201", "Kailua Road", "Kāneʻohe Bay Drive|Kaneohe Bay Drive"],
      ["Kaʻaʻahi Street|Kaaahi", "Keawe Street", "Atkinson Drive|Atkinson", "Paoakalani Avenue|Paoakalani", "Kaʻiulani Avenue|Kaiulani Ave", "Seaside Avenue", "Saratoga Road", "Olohana Street", "Middle Street", "Puʻuloa Road|Puuloa", "Harding Avenue", "Aolele Street", "Pūpūkea Road|Pupukea Road", "Kaukonahua Road", "Kamokila Boulevard", "Kualakaʻi Parkway|Kualakai|North-South Road", "Kapolei Parkway", "Kaʻahumanu Street|Kaahumanu St", "Kaonohi Street|Kaonohi", "Moanalua Road", "Lusitana Street", "Prospect Street", "Alexander Street", "Keolu Drive"]
    ]
  },
  {
    q: "Name a store or shopping center in Hawaiʻi",
    t: [
      ["Ala Moana Center|Ala Moana", "Longs Drugs|Longs"],
      ["Foodland", "Don Quijote|Don Quixote|Donki|Daiei", "Times Supermarket|Times", "ABC Stores|ABC", "Pearlridge|Pearlridge Center", "Costco"],
      ["Kāhala Mall|Kahala Mall", "Windward Mall", "Ka Makana Aliʻi|Ka Makana Alii", "Royal Hawaiian Center", "International Market Place", "Waikele Premium Outlets|Waikele", "Ward Village|Ward Centers", "City Mill", "Star Market", "KTA|KTA Super Stores", "Tamura's|Tamuras", "Shirokiya", "Whalers Village", "Queen Kaʻahumanu Center|Kaahumanu Center", "Prince Kūhiō Plaza|Prince Kuhio Plaza", "Kukui Grove|Kukui Grove Center", "Liberty House", "Sears"],
      ["Big Save", "Safeway", "HPM|HPM Building Supply", "Aloha Tower Marketplace", "Mililani Town Center", "Kapolei Commons", "Maui Mall", "Lahaina Cannery Mall|Cannery Mall", "Koko Marina Center|Koko Marina", "Hawaiʻi Kai Towne Center|Hawaii Kai Towne Center", "Windward City Shopping Center|Windward City", "Market City", "Ward Warehouse", "Puck's Alley|Pucks Alley", "Pearl Highlands Center|Pearl Highlands", "Waimalu Shopping Center", "Stadium Mall", "Dole Cannery", "Keauhou Shopping Center", "Kona Commons", "Queens' MarketPlace|Queens Marketplace", "Kings' Shops|Kings Shops", "Coconut Marketplace", "Kauaʻi Village|Kauai Village", "Waiākea Center|Waiakea Center", "Marukai", "Nijiya", "Palama Supermarket|Palama Market", "Gem|Gem Store", "Woolworth|Woolworths", "Holiday Mart"],
      ["Sack N Save|Sack and Save", "Food Pantry", "Kamehameha Shopping Center", "Kahului Shopping Center", "Tamashiro Market", "Kokua Market", "Down to Earth", "Island Naturals", "Ben Franklin|Ben Franklin Crafts", "HIC|Hawaiian Island Creations", "Town & Country Surf|T&C|Town and Country", "Hilo Hattie", "Iida's|Iidas"]
    ]
  },
  {
    q: "Name something in a Hawaiʻi plate lunch",
    t: [
      ["Rice|two scoop rice|two scoops rice|white rice", "Mac salad|macaroni salad"],
      ["Kalua pig|kalua pork", "Chicken katsu|katsu", "Teriyaki beef|teri beef", "Kalbi|kalbi short ribs", "Garlic chicken", "Loco moco", "Hamburger steak|hamburger", "BBQ chicken|barbecue chicken"],
      ["Mochiko chicken", "Beef stew", "Laulau", "Lomi salmon", "Pork adobo|adobo", "Spam", "Mahi mahi|mahi|fried mahi", "Chili|chili rice", "Curry|beef curry", "Fried chicken", "Shoyu chicken", "Hawaiian plate", "Mixed plate", "Furikake salmon", "Korean chicken", "Poke"],
      ["Oxtail soup|oxtail", "Meat jun", "Mandoo|mandu", "Butterfish|misoyaki butterfish", "Pipikaula", "Squid lūʻau|squid luau", "Chicken long rice", "Kim chee|kimchi", "Tonkatsu|pork katsu", "Sweet sour spare ribs|sweet sour ribs", "Brown gravy|gravy", "Corned beef cabbage|corned beef and cabbage", "Pork tofu", "Garlic shrimp", "Ahi fry|fried ahi", "Fish tempura", "Teriyaki chicken|teri chicken", "Beef broccoli", "Pork chop|pork chops", "Haupia"],
      ["Pork and peas|pork with peas", "Chop steak", "Meat loaf|meatloaf", "Chicken papaya|tinola", "Sinigang", "Dinuguan", "Pinakbet", "Lechon kawali", "Fried noodles|chow mein", "Potato mac salad|potato mac", "Tossed salad|green salad", "Takuan", "Kalua cabbage", "Nishime", "Shoyu pork", "Ahi limu poke|limu poke"]
    ]
  },
  {
    q: "Name a family word in Hawaiian",
    t: [
      ["ʻOhana|ohana", "Tūtū|tutu"],
      ["Kupuna|kūpuna|kupuna", "Keiki", "Makua", "Kāne|kane", "Wahine"],
      ["Makuakāne|makuakane|father", "Makuahine|mother", "Hānai|hanai", "Pēpē|pepe|baby", "Moʻopuna|moopuna|grandchild"],
      ["Kaikuaʻana|kaikuaana", "Kaikaina", "Kaikunāne|kaikunane", "Kaikuahine", "Keikikāne|keikikane", "Kaikamahine", "Kupuna kāne|kupuna kane|grandfather", "Kupuna wahine|grandmother"],
      ["Hiapo|firstborn", "Muli loa|lastborn", "Pōkiʻi|pokii", "Punahele|favorite", "Kaikoʻeke|kaikoeke", "Hūnōna|hunona", "Makua hūnōai|makua hunoai", "Kupuna kualua", "Moʻopuna kuakahi|moopuna kuakahi", "Kahu hānai|kahu hanai"]
    ]
  },
  {
    q: "Name a Hawaiʻi politician, past or present",
    t: [
      ["Barack Obama|Obama", "Daniel Inouye|Inouye|Dan Inouye"],
      ["Josh Green", "Brian Schatz|Schatz", "Mazie Hirono|Hirono", "Tulsi Gabbard|Gabbard", "David Ige|Ige", "Neil Abercrombie|Abercrombie", "Rick Blangiardi|Blangiardi"],
      ["Linda Lingle|Lingle", "Ben Cayetano|Cayetano", "John Waiheʻe|John Waihee|Waihee", "George Ariyoshi|Ariyoshi", "Patsy Mink|Patsy Takemoto Mink", "Daniel Akaka|Akaka", "Hiram Fong", "Spark Matsunaga|Matsunaga", "Mufi Hannemann|Mufi", "Kirk Caldwell", "Jill Tokuda|Tokuda", "Ed Case", "Frank Fasi|Fasi", "John A. Burns|Jack Burns|John Burns"],
      ["Jeremy Harris", "Peter Carlisle", "Colleen Hanabusa|Hanabusa", "Cecil Heftel", "Duke Aiona|James Duke Aiona|Aiona", "Kai Kahele|Kahele", "Charles Djou|Djou", "Mark Takai", "Sanford Dole|Sanford B. Dole", "Lorrin Thurston", "Pat Saiki", "William Quinn", "Sylvia Luke", "Shan Tsutsui", "Neal Blaisdell|Blaisdell", "Robert Wilcox|Robert William Wilcox"],
      ["Prince Kūhiō|Kuhio|Jonah Kuhio Kalanianaole", "Wallace Rider Farrington", "Lawrence Judd", "Oren Long", "Joseph Farrington", "Samuel Wilder King", "Doug Chin", "Clayton Hee", "Johnny Wilson|John H. Wilson", "Eileen Anderson", "Carol Fukunaga", "Brickwood Galuteria", "Duke Kahanamoku|Sheriff Duke", "Ron Menor", "Kaniela Ing", "Kalani English", "Ann Kobayashi"]
    ]
  },
  {
    q: "Name a military base or site in Hawaiʻi",
    t: [
      ["Pearl Harbor"],
      ["Schofield Barracks|Schofield", "Hickam|Hickam Air Force Base|Joint Base Pearl Harbor-Hickam|JBPHH", "Kāneʻohe Bay|Kaneohe Marine Base|Marine Corps Base Hawaii|MCBH", "Fort Shafter"],
      ["Pōhakuloa|Pohakuloa|PTA", "Wheeler|Wheeler Army Airfield", "Barbers Point|NAS Barbers Point|Kalaeloa", "Camp Smith|Camp H.M. Smith", "Tripler|Tripler Army Medical Center", "Pacific Missile Range Facility|PMRF|Barking Sands", "Bellows", "Fort DeRussy", "Ford Island"],
      ["Kahuku Training Area", "Mākua Military Reservation|Makua", "Dillingham Airfield|Dillingham", "Lualualei|Naval Magazine Lualualei", "Fort Ruger", "Fort Kamehameha", "Helemano", "Kunia Tunnel|Kunia", "Puʻuloa Range|Puuloa Range", "Kīlauea Military Camp|Kilauea Military Camp|KMC", "Red Hill"],
      ["Fort Weaver", "Fort Armstrong", "Luke Field", "Mōkapu|Mokapu", "Kōkeʻe Air Force Station|Kokee Air Force Station", "Mount Kaʻala station|Kaala", "Kaʻena Point Satellite Tracking Station|Kaena Point tracking station", "Opana Radar Site|Opana", "Camp Catlin", "Iroquois Point"]
    ]
  },
  {
    q: "Name a plant Polynesians brought to Hawaiʻi by canoe",
    t: [
      ["Kalo|taro", "Niu|coconut"],
      ["ʻUlu|ulu|breadfruit", "Kī|ki|ti|ti leaf", "ʻUala|uala|sweet potato", "Maiʻa|maia|banana", "Kō|ko|sugarcane|sugar cane", "Kukui|candlenut"],
      ["ʻAwa|awa|kava", "Noni|Indian mulberry", "Wauke|paper mulberry", "Ipu|bottle gourd|gourd", "ʻOhe|ohe|bamboo", "ʻŌhiʻa ʻai|ohia ai|mountain apple", "Uhi|yam"],
      ["Pia|arrowroot|Polynesian arrowroot", "ʻŌlena|olena|turmeric", "ʻAwapuhi|awapuhi|shampoo ginger|wild ginger", "Hau|hau tree", "Milo|portia tree", "Kamani", "Kou"],
      ["Hoi|bitter yam", "ʻApe|ape", "Pāʻihi|paihi", "ʻAuhuhu|auhuhu|fish poison plant"]
    ]
  },
  {
    q: "Name a tree that grows in Hawaiʻi",
    t: [
      ["Palm|palm tree|coconut palm|coconut tree", "Koa"],
      ["ʻŌhiʻa|ohia|ʻōhiʻa lehua", "Banyan", "Plumeria", "Kukui", "Monkeypod"],
      ["Hala|pandanus", "Kiawe", "Milo", "Wiliwili", "Sandalwood|ʻiliahi|iliahi", "Mango", "Kamani", "Rainbow eucalyptus|eucalyptus", "Norfolk pine|Cook pine", "Shower tree|rainbow shower", "Royal poinciana|flame tree|poinciana", "Jacaranda", "Breadfruit|ʻulu", "Avocado|pear", "African tulip"],
      ["Māmane|mamane", "Naio", "Lama", "Loulu|Hawaiian fan palm", "Hau", "Kou", "Ironwood", "Albizia", "Strawberry guava|waiawī|waiawi", "Java plum|jambolan", "Octopus tree|umbrella tree|schefflera", "Christmas berry", "Autograph tree|copey", "Mahogany", "Silk oak", "Paperbark", "Tropical almond|false kamani", "Be-still tree", "Sausage tree", "Gold tree", "Cannonball tree"],
      ["Kauila", "Koaiʻa|koaia", "Olopua", "Pāpala kēpau|papala kepau", "Alaheʻe|alahee", "Halapepe", "Kōlea|kolea", "Kōpiko|kopiko", "Pilo", "ʻŌlapa|olapa", "Uhiuhi", "Hōʻawa|hoawa", "Kokiʻo|kokio", "Hame", "Āulu|aulu", "Lonomea", "Nīoi|nioi", "Lapalapa", "Kalia", "Mānele|manele|soapberry"]
    ]
  },
  {
    q: "Name a word from the traditional Hawaiian land system",
    t: [
      ["Ahupuaʻa|ahupuaa", "Mauka"],
      ["Makai", "Loʻi|loi|taro patch", "Moku", "Heiau", "Kuleana"],
      ["ʻIli|ili", "ʻAuwai|auwai|irrigation ditch", "Loko iʻa|loko ia|fishpond", "Konohiki", "Māhele|mahele|Great Mahele", "Kahakai|beach", "Pali|cliff"],
      ["Kula|upland plains", "Wao kele|rainforest", "Wao akua", "Wao kanaka", "Māla|mala|garden", "Kahawai|stream", "Muliwai|estuary", "Kīhāpai|kihapai", "Kalana", "Ahu|cairn", "Pūnāwai|punawai|spring"],
      ["ʻIli kūpono|ili kupono", "Moʻo ʻāina|moo aina", "Paukū|pauku", "Lele", "Kuāuna|kuauna", "Poʻowai|poowai", "Kaiāulu|kaiaulu", "Koʻele|koele", "Mākāhā|makaha|fishpond gate", "Kuapā|kuapa|fishpond wall"]
    ]
  },
  {
    q: "Name a Hawaiʻi weather word or named wind or rain",
    t: [
      ["Trade winds|trades|trade wind", "Vog"],
      ["Kona winds|Kona wind|Kona low|Kona", "Rainbow|ānuenue|anuenue", "Liquid sunshine", "Hurricane", "Tsunami"],
      ["Hurricane Iniki|Iniki", "Hurricane Iwa|Iwa", "Hurricane Lane|Lane", "Ua|rain", "Makani|wind", "Snow|Mauna Kea snow", "Flash flood|flood", "Mist|ʻohu|ohu|noe", "Waterspout", "Brushfire|wildfire"],
      ["Tuahine", "Waʻahila|waahila", "Kanilehua", "Kīpuʻupuʻu|kipuupuu", "Apuakea", "Pāʻūpili|paupili", "Kākea|kakea", "Kūkalahale|kukalahale", "Hurricane Dot|Dot", "Moonbow|night rainbow|ānuenue pō"],
      ["Alaʻeli|alaeli", "Kahaukani", "Kili noe", "Kili ʻohu|kili ohu", "Pōʻaihale|poaihale", "Kulu pākakahi|kulu pakakahi", "Hukiheʻenehu|hukiheenehu", "Hoʻopala ʻōhiʻa|hoopala ohia", "Hoʻopuluhīnano|hoopuluhinano", "Kuāua|kuaua", "Līlīlehua|lililehua", "ʻUkiukiu|ukiukiu", "Naulu", "Kaiāulu|kaiaulu"]
    ]
  },
  {
    q: "Name a tool, weapon or object from old Hawaiʻi",
    t: [
      ["Surfboard|papa heʻe nalu|papa hee nalu", "Canoe|waʻa|waa"],
      ["Poi pounder|pōhaku kuʻi ʻai|pohaku kui ai", "Fishhook|makau", "Kapa|tapa", "Feather cloak|ʻahu ʻula|ahu ula|feather cape", "Spear|ihe", "Net|ʻupena|upena|fishing net"],
      ["Adze|koʻi|koi", "Calabash|ʻumeke|umeke", "Mahiole|feathered helmet|helmet", "Kāhili|kahili", "Lei niho palaoa|whale tooth pendant", "Shark tooth club|leiomano|shark tooth weapon", "Poi board|papa kuʻi ʻai|papa kui ai", "Lauhala mat|moena|mat", "Kōnane board|papamū|papamu"],
      ["Hōlua sled|papa hōlua|holua sled", "ʻUlu maika stone|ulu maika", "ʻŌʻō|oo|digging stick", "Kapa beater|iʻe kuku|ie kuku", "Sling|maʻa|maa", "Pāhoa|pahoa|dagger", "Kūʻula|kuula|fishing shrine", "Kiʻi|kii|tiki", "Hale|thatched house|grass house", "Stone lamp|poho kukui|kukui lamp", "Feather lei|lei hulu"],
      ["Kāpala|kapala|kapa stamp", "Kūpeʻe niho ʻīlio|dog tooth anklet", "Lāʻau pālau|laau palau|war club", "Pīkoi|pikoi", "Hoe|paddle", "ʻIako|iako", "Lūheʻe|luhee|octopus lure", "Hīnaʻi|hinai|fish trap", "Makaloa mat|makaloa"]
    ]
  },
  {
    q: "Name a traditional Hawaiian sport or game",
    t: [
      ["Surfing|heʻe nalu|hee nalu", "Canoe racing|paddling|outrigger"],
      ["Kōnane|konane", "Hōlua|holua|lava sledding", "ʻUlu maika|ulu maika|Hawaiian bowling", "Lua|Hawaiian martial art", "Spear throwing|ʻōʻō ihe|oo ihe", "Bodysurfing|kaha nalu"],
      ["Hākōkō|hakoko|wrestling", "Uma|pā uma|pa uma|wrist wrestling|arm wrestling", "Mokomoko|kuʻikuʻi|kuikui|boxing", "Kūkini|kukini|foot racing", "Lele kawa|cliff jumping", "Makahiki games|Makahiki", "Kite flying|lupe|lele lupe", "String figures|hei|cats cradle"],
      ["Pūhenehene|puhenehene", "Loulou|finger pulling", "Kulakulaʻi|kulakulai|pushing contest", "Honuhonu", "Peʻepeʻe akua|peepee akua|hide and seek", "Lono mauli pau|rock paper scissors", "Pala ʻie|pala ie", "Lele koali|koali|swinging", "Moa pahee|pahee|dart sliding", "Kākālāʻau|kakalaau|spear fencing"],
      ["Kilu", "ʻUme|ume", "Pūhene|puhene", "Keʻa pua|kea pua", "Kaupua"]
    ]
  }
];
