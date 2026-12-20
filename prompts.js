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
      ["Nihoa", "Mokumanamana|Necker|Necker Island", "Midway|Kuaihelani|Midway Atoll", "Laysan|Kauō", "Lisianski|Papaʻāpoho", "Kure|Kure Atoll|Hōlanikū", "French Frigate Shoals|Lalo", "Pearl and Hermes|Pearl and Hermes Atoll|Manawai", "Gardner Pinnacles|Pūhāhonu", "Molokini", "Lehua", "Kaʻula", "Ford Island|Mokuʻumeʻume", "Mokoliʻi|Chinamans Hat", "Mokulua|Mokuluas|Moku Nui", "Coconut Island|Moku o Loʻe", "Manana|Rabbit Island", "Mokuʻauia|Goat Island", "Popoiʻa|Flat Island", "Kāohikaipu|Kaohikaipu", "Mokuola|Coconut Island Hilo", "Kapapa", "Mokumanu", "Moku Iki", "Mōkōlea|Mokolea", "Sand Island", "Mokuhoʻoniki|Mokuhooniki", "Maro Reef|Nalukākala"]
    ]
  },
  {
    q: "Name a beach on Oʻahu",
    t: [
      ["Waikīkī"],
      ["Lanikai", "Sunset Beach|Sunset", "Waimea Bay", "Hanauma Bay|Hanauma", "Kailua|Kailua Beach"],
      ["Pipeline|Banzai Pipeline|ʻEhukai", "Ala Moana|Ala Moana Beach", "Makapuʻu", "Sandy Beach|Sandys", "Waimānalo", "Haleʻiwa|Haleiwa Beach", "Ko Olina|Koolina", "Kualoa"],
      ["Kahana Bay", "Bellows", "Mokulēʻia", "Mākaha", "Yokohama|Keawaʻula", "Pounders|Lāʻie Beach", "Laniakea", "Sharks Cove|Pūpūkea", "Kaʻaʻawa", "Kaimana|Sans Souci", "Queens|Queens Beach", "Kahala|Waiʻalae", "Diamond Head Beach", "Turtle Bay|Kuilima", "Electric Beach|Kahe Point", "Hālona Cove|Halona Cove|Eternity Beach", "Magic Island", "Kahanamoku Beach|Duke's beach", "Gray's Beach|Grays"],
      ["Sherwoods|Puʻuō", "Kaiona", "Swanzy", "Punaluʻu", "Mālaekahana", "Keaʻau", "Pōkaʻī Bay", "Nānākuli", "White Plains", "Kalama", "Hauʻula", "Kawela Bay", "Ewa Beach|ʻEwa Beach", "Barbers Point|Kalaeloa", "Ke Iki", "Papaʻiloa|Police Beach", "Kahuku", "Kūhiō|Kuhio Beach", "Fort DeRussy", "Makua|Mākua", "Kaʻena Point", "Chuns Reef|Chuns", "Three Tables", "Aliʻi Beach Park|Alii Beach", "Waiʻalae Beach Park|Waialae Beach", "Māʻili Beach|Maili", "Tracks", "Lualualei Beach", "China Walls", "Kaupō Beach|Kaupo", "Hukilau Beach", "Kokololio", "Kawailoa"]
    ]
  },
  {
    q: "Name a fish you'd find in Hawaiʻi",
    t: [
      ["ʻAhi|tuna|yellowfin", "Mahimahi|mahi|dorado"],
      ["Humuhumunukunukuāpuaʻa|humuhumu|reef triggerfish|triggerfish", "Ono|wahoo", "Opah|moonfish"],
      ["Uhu|parrotfish", "Aku|skipjack", "ʻŌpakapaka|pink snapper", "Onaga|red snapper|ruby snapper", "Moi|threadfin", "Ulua|giant trevally|trevally", "Manini|convict tang", "Yellow tang|lauʻīpala", "Moorish idol|kihikihi"],
      ["Butterflyfish|lauwiliwili|kikakapu", "Papio", "Akule|bigeye scad", "ʻŌpelu|mackerel scad", "Hāpuʻupuʻu|grouper|sea bass", "Weke|goatfish", "Nenue|chub|rudderfish", "Uku|gray snapper|grey snapper", "Kajiki|blue marlin|marlin", "Shutome|swordfish", "Monchong", "Kala|unicornfish", "Puhi|eel|moray|moray eel", "Kumu", "Taʻape|bluestripe snapper", "Hīnālea|wrasse", "Pufferfish|ʻōʻopu hue|puffer", "Kawakawa|little tuna|bonito", "Roi|peacock grouper", "ʻŌmilu|omilu|bluefin trevally"],
      ["ʻAweoweo|bigeye", "Mamo|sergeant major", "Kole|goldring surgeonfish", "Lai|leatherback|queenfish", "Awa|milkfish", "ʻAmaʻama|mullet", "Āholehole|flagtail", "ʻŌʻio|bonefish", "Palani|eyestripe surgeonfish", "Nairagi|striped marlin", "Kūpīpī", "Maiko", "ʻUʻu|soldierfish|menpachi", "Pāoʻo|blenny", "ʻOʻopu|goby", "Kākū|barracuda", "Mano|shark", "Hebi|spearfish", "ʻAhi pālaha|albacore", "Toʻau|toau|blacktail snapper", "Ehu|squirrelfish snapper", "Gindai", "Nohu|scorpionfish|hogo", "Kagami ulua|threadfin jack", "Pualu|ringtail surgeonfish", "Maikoiko", "Naʻenaʻe|naenae", "Kalekale", "Lehi"]
    ]
  },
  {
    q: "Name a local Hawaiʻi food",
    t: [
      ["Poke|poke bowl", "Spam musubi|musubi"],
      ["Loco moco", "Shave ice|shaved ice", "Poi", "Kālua pig|kalua pork|kalua", "Plate lunch", "Malasada|malasadas"],
      ["Laulau", "Haupia", "Saimin", "Huli huli chicken|huli huli", "Lomi salmon|lomilomi salmon", "Manapua", "Mac salad|macaroni salad", "Chicken long rice", "Garlic shrimp", "Spam eggs rice|spam and eggs|spam eggs", "Oxtail soup|oxtail", "Korean chicken", "Spam", "Beef stew", "Hamburger steak", "Mixed plate", "Hawaiian plate", "Garlic chicken"],
      ["Pipikaula", "Butter mochi", "Kūlolo", "Squid lūʻau|luau stew", "Li hing mui|crack seed", "Chicken katsu|katsu", "Smoke meat", "Andagi|andagi", "ʻOpihi|limpets", "Kalbi|kalbi ribs", "Spam fried rice", "Teri beef|teriyaki beef", "Shoyu chicken", "Lilikoʻi butter|passion fruit butter", "Hawaiian sweet bread|sweet bread", "Meat jun", "Fried saimin", "Gau gee", "Chow fun", "Pork adobo|adobo", "Lumpia", "Pancit", "Mochiko chicken", "Kim chee|kimchi", "Okinawan sweet potato|purple sweet potato", "Ahi limu poke|limu poke", "Poi mochi", "Dry mein", "Furikake ahi|furikake salmon", "Mochi ice cream", "Spam katsu", "Local fried rice|fried rice", "Misoyaki butterfish|butterfish", "POG|passion orange guava"],
      ["ʻInamona", "Pateles|pasteles|pateles", "Arare|kakimochi", "Furikake chex|furikake mix", "Manjū|manju", "Chi chi dango|mochi", "Pohole", "ʻUlu|breadfruit", "Limu|seaweed", "Tako poke|tako", "Chili pepper water", "Hurricane popcorn", "Cone sushi|inari", "Pūlehu", "Portuguese sausage|portuguese bean soup", "Taro rolls|taro bread", "Guava chiffon|guava cake", "Pinakbet", "Dinuguan", "Bittermelon|ampalaya", "Pork hash", "Half moon", "Gau|nian gao", "Jai", "Nishime", "Kinpira gobo|kinpira", "Ozoni", "Kanten", "Sweet sour spare ribs", "Ogo|pickled ogo", "Pāʻiʻai|paiai", "Chocolate haupia pie|haupia pie", "Coco puffs", "Okazu|okazuya", "Bento", "Chicken hekka|hekka", "Nori chicken", "Shoyu ahi", "Ahi katsu", "Pork tofu", "Shoyu pork", "Chinese steamed fish|steamed fish"]
    ]
  },
  {
    q: "Name a Hawaiian aliʻi (ruler or high chief)",
    t: [
      ["Kamehameha I|Kamehameha|Kamehameha the Great"],
      ["Liliʻuokalani|Queen Liliuokalani", "Kalākaua|King Kalakaua|David Kalakaua"],
      ["Kamehameha II|Liholiho", "Kamehameha III|Kauikeaouli", "Kamehameha IV|Alexander Liholiho", "Kamehameha V|Lot Kapuaiwa|Lot Kamehameha", "Lunalilo|William Lunalilo", "Kaʻahumanu|Queen Kaahumanu", "Princess Kaʻiulani|Kaiulani"],
      ["Kaumualiʻi", "Kahekili", "Kalaniʻōpuʻu", "Keōpūolani", "Queen Emma|Emma Rooke|Emma", "Bernice Pauahi Bishop|Pauahi|Princess Pauahi", "Prince Kūhiō|Kuhio|Jonah Kuhio Kalanianaole", "Keʻelikōlani|Ruth Keelikolani|Princess Ruth"],
      ["Kīwalaʻō", "Kekāuluohi", "Kīnaʻu", "Keōua", "Kahahana", "Peleioholani", "ʻUmi|Umi a Liloa", "Līloa", "Kāʻeokūlani|Kaeo", "Kalanikupule", "Kapiʻolani|Queen Kapiolani", "Kekuaokalani", "Kamakahelei", "Keawe", "Piʻilani", "Kiha a Piilani|Kiha", "Hoapili", "Kalanimoku", "Kaʻiana|Kaiana", "Kānekapōlei|Kanekapolei", "Kalola", "Kekaulike", "Kamehamehanui", "Kapaʻakea|Kapaakea", "Keohokālole|Keohokalole", "Kekuʻiapoiwa|Kekuiapoiwa", "Liliha", "Boki", "Nāhiʻenaʻena|Nahienaena", "Victoria Kamāmalu|Kamamalu", "Deborah Kapule|Kapule", "Keawemauhili"]
    ]
  },
  {
    q: "Name a volcano or crater in Hawaiʻi",
    t: [
      ["Kīlauea", "Mauna Loa"],
      ["Mauna Kea", "Haleakalā", "Diamond Head|Lēʻahi"],
      ["Hualālai", "Kohala", "Punchbowl|Puowaina", "Koko Head", "Koko Crater|Kohelepelepe", "Halemaʻumaʻu", "Molokini"],
      ["Kamaʻehuakanaloa|Loihi|Lōʻihi", "Waiʻanae", "Koʻolau", "Puʻu ʻŌʻō|Puu Oo", "Kīlauea Iki", "Mokuʻāweoweo", "Waiʻaleʻale|Wai'ale'ale", "Hanauma|Hanauma crater", "Mauna Ulu"],
      ["West Maui|Mauna Kahālāwai|Mauna Kahalawai", "East Molokaʻi|Wailau", "Tantalus|Puʻu ʻŌhiʻa", "Salt Lake Crater|Āliapaʻakai|Aliapaakai", "Āliamanu|Aliamanu Crater", "Puʻu Puaʻi", "Kapoho", "Puʻu Wēkiu", "Lānaʻi|Pālāwai", "Makaʻopuhi", "Pauahi crater", "Lua Manu", "Keanakākoʻi", "Ulupau", "Puʻu Waʻawaʻa|Puu Waawaa", "Puʻu o Kaimukī|Kaimuki hill", "Puʻu ʻŌlaʻi|Puu Olai|Red Hill Maui", "Mauna Iki", "Puhimau crater|Puhimau", "Hiʻiaka crater"]
    ]
  },
  {
    q: "Name a Hawaiian word people use every day",
    t: [
      ["Aloha", "Mahalo"],
      ["ʻOhana", "Hula", "Lei", "Lūʻau", "ʻUkulele", "Wikiwiki|wiki wiki"],
      ["Keiki", "Kōkua", "Pau", "Mauka", "Makai", "Kāne", "Wahine", "Haole", "Pono", "Ono|ʻono", "Lānai", "Kahuna", "ʻĀina", "Kapu", "Honu"],
      ["Kuleana", "Hale", "Puka", "Hapa", "Kamaʻāina", "Malihini", "Akamai", "Pūpū", "Pilikia", "Lolo", "Huhū", "Kai", "Moana", "Mele", "Mana", "Kupuna|kūpuna", "Kumu", "Hana hou|hanahou", "ʻŌkole|okole", "ʻŌpala|opala", "Kolohe", "Pupule", "Hāpai|hapai", "Hemo", "Makana", "Nui", "Kākou|kakou", "Wai"],
      ["Hoʻoponopono", "Lōkahi", "Kaona", "Holoholo", "Kuʻuipo", "Kīpuka", "Wela", "Hauʻoli", "Manaʻo", "Makua", "Pule", "Hoʻomalimali", "Nani", "Lanakila", "Laulima", "Mālama", "Ea", "Hilahila", "Mākaukau", "ʻAʻole", "ʻAe", "Paniolo", "Hōʻailona", "Kapakahi", "Liʻiliʻi|liilii", "Pōmaikaʻi|pomaikai", "Maikaʻi|maikai", "Hoʻolauleʻa|hoolaulea", "Pāʻina|paina", "Kanikapila", "Hōʻike|hoike", "Kāhea|kahea", "Kuʻu|kuu"]
    ]
  },
  {
    q: "Name a bird found in Hawaiʻi",
    t: [
      ["Nēnē|Hawaiian goose"],
      ["Myna|mynah", "Pueo|owl|Hawaiian owl", "Albatross|Mōlī|Laysan albatross", "Chicken|rooster|moa"],
      ["ʻIʻiwi", "ʻApapane", "ʻAlalā|Hawaiian crow", "ʻIo|Hawaiian hawk", "Koloa|Hawaiian duck", "Zebra dove|dove", "Cardinal|red-crested cardinal|northern cardinal", "Pigeon"],
      ["ʻAmakihi", "ʻElepaio", "ʻAkepa", "ʻAkiapōlāʻau", "Palila", "ʻAlae ʻula|Hawaiian gallinule|moorhen", "Aeʻo|Hawaiian stilt|stilt", "Kōlea|Pacific golden plover|plover", "ʻIwa|frigatebird", "ʻUaʻu|Hawaiian petrel|petrel", "Koaʻe|tropicbird", "Puaiohi", "Java sparrow", "Common waxbill", "Mejiro|Japanese white-eye|white-eye", "Rose-ringed parakeet|parakeet", "Red-vented bulbul|bulbul", "Spotted dove", "Cattle egret|egret", "House finch|papaya bird", "Peacock|peafowl"],
      ["ʻŌʻō|Kauai oo", "Mamo|Hawaii mamo", "ʻĀkohekohe", "Kiwikiu|Maui parrotbill", "Poʻouli", "ʻAkikiki", "ʻAkekeʻe", "ʻAnianiau", "ʻŌmaʻo", "ʻAlauahio", "ʻŌʻū", "Nukupuʻu", "Noio|noddy|black noddy", "Manu-o-Kū|white tern|fairy tern", "ʻUaʻu kani|shearwater|wedge-tailed shearwater", "ʻAlae keʻokeʻo|Hawaiian coot|coot", "ʻAuku'u|night heron|black-crowned night heron", "Kioea|bristle-thighed curlew", "ʻŪlili|wandering tattler", "ʻAkialoa", "Saffron finch", "White-rumped shama|shama", "Erckel's francolin|francolin", "Wild turkey|turkey", "Japanese bush warbler|uguisu", "Red-billed leiothrix|leiothrix", "Nutmeg mannikin|spice finch", "Ring-necked pheasant|pheasant", "Chukar", "Barn owl", "Laysan duck", "Nihoa finch", "Millerbird", "Laysan finch", "Black-footed albatross|kaʻupu", "Red-footed booby|ʻā", "Brown booby"]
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
      ["Hala|pandanus|lauhala", "ʻUlu|breadfruit", "Noni", "Hāpuʻu|tree fern", "Mokihana", "Lokelani", "Kou", "Milo", "Kamani", "ʻŌhai aliʻi|pride of barbados", "Crown flower|pua kalaunu", "Wiliwili", "Sandalwood|ʻiliahi", "Pua aloalo", "Banyan", "Pakalana", "Lauaʻe|lauae fern", "Shell ginger", "Gardenia|kiele", "Sugarcane|kō", "Coffee|coffee plant"],
      ["Kokiʻo|kokiʻo keʻokeʻo", "Hinahina", "ʻIliau", "Hāhā|cyanea", "ʻŌlulu|alula|cabbage on a stick", "Pōhinahina", "Paʻu o Hiʻiaka", "ʻĀkia", "ʻŪlei", "ʻŌhelo", "Māmaki", "ʻAmaʻu", "Uluhe", "ʻIlieʻe", "Nehe", "ʻAkulikuli", "Pōpolo", "ʻUki ʻuki", "Māmane", "Naio", "Kōpiko", "Lama", "Palapalai", "Nāʻū|Hawaiian gardenia", "Pōhuehue|beach morning glory", "Kokiʻo ʻula|red hibiscus", "Maʻo|Hawaiian cotton", "Greensword", "Pūkiawe|pukiawe"]
    ]
  },
  {
    q: "Name a sea animal you could see in Hawaiʻi",
    t: [
      ["Honu|green sea turtle|sea turtle|turtle", "Humpback whale|whale|koholā"],
      ["Monk seal|Hawaiian monk seal|seal|ʻīlio holo i ka uaua", "Dolphin|spinner dolphin|naiʻa", "Manta ray|manta|hāhālua", "Shark|manō|tiger shark"],
      ["Octopus|heʻe|tako", "Eel|moray|puhi", "Sea urchin|wana|urchin", "Hawksbill|honuʻea", "Box jellyfish|jellyfish", "Coral", "Man o war|Portuguese man o war", "Eagle ray|spotted eagle ray|hīhīmanu", "Stingray"],
      ["ʻOpihi|limpet", "Sea cucumber|loli", "Slate pencil urchin|hāʻukeʻuke", "Crab|ʻaʻama|ghost crab|ʻōhiki", "Lobster|ula|spiny lobster", "Sea star|starfish|peʻa", "Nudibranch", "Squid|mūheʻe", "Pilot whale", "Spotted dolphin", "Whitetip reef shark|whitetip", "Bottlenose dolphin", "Hermit crab", "Whale shark", "Seahorse", "Flying fish|mālolo|malolo", "Pufferfish|puffer"],
      ["Leatherback|leatherback turtle", "Hammerhead|manō kihikihi", "Beaked whale|Cuviers beaked whale", "False killer whale", "ʻŌpae|shrimp", "ʻŌpae ʻula|red shrimp", "Bobtail squid|Hawaiian bobtail squid", "Spanish dancer", "Cowry|cowrie|leho", "Tritons trumpet|pū", "Sea hare|kualakai", "Mantis shrimp", "Christmas tree worm", "Feather duster", "Sperm whale", "Orca|killer whale", "Pygmy killer whale", "Melon-headed whale", "Frogfish", "Garden eel", "Olive ridley", "Kona crab|papaʻi kualoa", "Collector urchin|hawaʻe|hawae", "Blue dragon|blue dragon nudibranch", "Barracuda|kākū", "Galapagos shark", "Sandbar shark", "Rough-toothed dolphin", "Risso's dolphin", "Bryde's whale", "Fin whale", "Minke whale", "Lionfish|turkeyfish", "Night octopus|heʻe pūloa", "Needlefish|ʻaha"]
    ]
  },
  {
    q: "Name a song about Hawaiʻi or by a Hawaiian artist",
    t: [
      ["Over the Rainbow|Somewhere over the rainbow|Over the Rainbow What a Wonderful World", "Aloha ʻOe|Aloha Oe"],
      ["Tiny Bubbles", "Blue Hawaii", "Hawaiian Roller Coaster Ride", "Hawaii Five-O|Hawaii Five-O theme|Hawaii 5-0", "Pearly Shells", "Mele Kalikimaka", "Hawaiʻi Ponoʻī"],
      ["Hawaiʻi 78|Hawaii 78", "My Little Grass Shack|Little Grass Shack", "Lovely Hula Hands", "Sweet Leilani", "Hiʻilawe", "White Sandy Beach|White Sandy Beach of Hawaii", "Kaulana Nā Pua", "Hawaiian Wedding Song|Ke Kali Nei Au", "Hawaiian Lullaby", "Hawaiʻi Aloha|Hawaii Aloha"],
      ["E Ala E", "Kawika", "Waimānalo Blues", "Puamana", "Kuʻu Home O Kahaluʻu", "Honolulu City Lights", "Island Style", "Henehene Kou ʻAka", "Pūpū Hinuhinu", "Beyond the Reef", "Lahainaluna", "Molokaʻi Slide", "Ka Uluwehi O Ke Kai", "Hanalei Moon", "Hōlei", "Better Together", "Banana Pancakes", "Just the Way You Are", "Uptown Funk", "Kawaipunahele", "Hawaiian Supaman", "E Kuʻu Morning Dew|E Kuu Morning Dew", "Kōkeʻe|Kokee", "Grenade", "Locked Out of Heaven", "24K Magic", "Die With a Smile", "APT.|APT", "Upside Down", "While My Guitar Gently Weeps", "Cool Down", "Ehu Girl", "Pua Kiele"],
      ["Ahi Wela", "Wahine ʻIlikea", "Kaimana Hila", "Waikīkī", "Ulupalakua", "Kaʻa Ahi Kahului", "Hula O Makee", "Hawaiian Soul", "Nā Moku ʻEhā", "Kaleohano", "Pua Lililehua", "Kuʻu Pua I Paoakalani", "Hele On to Kauai", "Sanoe", "Kanaka Waiwai", "Ka Makani Kāʻili Aloha|Ka Makani Kaili Aloha", "Kona Kai ʻŌpua|Kona Kai Opua", "Pua Hone", "Pupu A ʻO ʻEwa|Pupu A O Ewa", "Mi Nei", "Sitting, Waiting, Wishing|Sitting Waiting Wishing", "Night and You", "The Hurt"]
    ]
  },
  {
    q: "Name something you'd see at a lūʻau",
    t: [
      ["Hula|hula dancers", "Lei", "Kālua pig|pig|roast pig"],
      ["Poi", "Fire dance|fire knife|fire dancer|siva afi", "Mai tai", "ʻUkulele", "Grass skirt|hula skirt", "Haupia"],
      ["Lomi salmon", "Laulau", "Conch shell|pū|conch", "Tiki torch|tiki torches", "Imu|underground oven", "Pūpū", "Coconut", "Ipu|gourd drum", "Chicken long rice", "Poke", "Pineapple", "Slack key|slack key guitar", "Steel guitar"],
      ["ʻUlīʻulī|feather gourd", "Pūʻili|bamboo rattle", "Kālaʻau|sticks", "ʻIliʻili|stones", "Pahu|drum", "Kūlolo", "Squid lūʻau", "ʻOpihi", "Sweet potato|ʻuala", "Ti leaves", "Tiki|tiki carving", "Coconut bra", "Aloha shirt", "Tahitian dance|ʻōteʻa|otea", "Shell lei"],
      ["Oli|chant", "Kahiko", "ʻAuana", "Hoʻokupu", "Pāʻū", "Kūpeʻe|anklets", "Haku lei", "Kapa|tapa", "Ipu heke", "Kukui nut lei|kukui lei", "Kumu hula", "Kahili", "Lauhala mat|lauhala", "Kava|ʻawa", "Hale|thatched hut", "Torch lighting", "Pule|blessing", "Hukilau", "Poi balls|Maori poi", "Haka", "Blue Hawaii cocktail", "Coconut tree climbing", "Emcee|MC"]
    ]
  },
  {
    q: "Name a hike in Hawaiʻi",
    t: [
      ["Diamond Head|Lēʻahi"],
      ["Koko Head|Koko Crater stairs|Koko Head stairs", "Mānoa Falls", "Lanikai Pillbox|Kaiwa Ridge|pillbox", "Kalalau|Kalalau Trail", "Stairway to Heaven|Haʻikū Stairs", "Makapuʻu Lighthouse|Makapuu"],
      ["Kuliʻouʻou Ridge", "Olomana|Three Peaks", "Kīlauea Iki", "Waimea Canyon", "Pīpīwai|bamboo forest", "Sliding Sands|Keonehēʻeheʻe", "Crouching Lion|Puʻu Manamana", "Kaʻena Point", "ʻAiea Loop", "Maunawili Falls", "Hanakāpīʻai", "Sleeping Giant|Nounou", "Waiheʻe Ridge", "Ehukai Pillbox"],
      ["Wiliwilinui", "Lanipō", "Hawaiʻi Loa Ridge", "Tantalus|Puʻu ʻŌhiʻa", "Kuaokalā", "Mauna Loa Trail", "Halemaʻumaʻu Trail", "Pololū", "Waipiʻo", "Kalepa Ridge", "Awaʻawapuhi", "Pihea", "Alakaʻi Swamp", "Twin Falls", "Judd Trail", "Hoapili|Kings Trail", "Lulumahu", "Ka Iwi", "Puʻu Pia", "Kaʻau Crater|Kaau Crater", "Makiki Valley Loop|Makiki Valley", "Mānoa Cliffs|Manoa Cliffs", "Mariner's Ridge|Mariners Ridge", "Pink Pillbox|Puʻu o Hulu", "Waʻahila Ridge|Waahila Ridge", "Hālemauʻu|Halemauu", "Captain Cook Monument|Kaʻawaloa", "Green Sand Beach|Papakōlea"],
      ["Bowman", "Mount Kaʻala|Kaala", "Kalāwahine", "Mānana", "Waimano", "Mauʻumae", "Pali Puka", "Moanalua Valley|Kamananui", "Kalaupapa|Kalaupapa Trail", "Muliwai", "Kīlohana", "Nāpau Crater", "Puʻu Huluhulu", "Nuʻalolo", "Halemanu", "Kaunala", "Mauna Kea Summit Trail|Humuʻula", "Kapaʻa Ridge", "Puʻu Māʻeliʻeli", "Hauʻula Loop", "Kalaupapa Lookout", "Koko Crater Arch", "Kahana Valley", "Likeke Falls", "Maʻakua Gulch|Maakua Gulch", "Kaipapaʻu|Kaipapau", "Kealia Trail", "Dupont Trail", "Moanalua Saddle", "Pali Notches", "Kuilau Ridge", "Canyon Trail", "Kukui Trail", "Iliau Nature Loop", "Waihou Spring", "Lahaina Pali", "Kapalua Coastal Trail", "Waikamoi", "Mauna Loa Observatory Trail"]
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
      ["Kualoa Ranch", "Duke statue|Duke Kahanamoku statue", "Aloha Tower", "Bishop Museum", "Kamehameha statue|King Kamehameha statue", "Byodo-In|Byodo-In Temple", "Royal Hawaiian Hotel|Pink Palace", "Mokoliʻi|Chinamans Hat", "Waimea Valley", "Honolulu Zoo", "Waikīkī Aquarium", "Punchbowl|National Memorial Cemetery of the Pacific", "USS Missouri|Battleship Missouri|Mighty Mo", "Sea Life Park", "Kāneʻohe Sandbar|Kaneohe Sandbar|Ahu o Laka"],
      ["Makapuʻu Lighthouse", "Hālona Blowhole|blowhole", "Moana Surfrider", "Kaʻena Point", "Foster Botanical Garden", "Shangri La", "Queen Emma Summer Palace", "Kawaiahaʻo Church", "Hawaiʻi State Capitol|State Capitol", "Kapiʻolani Park", "Aloha Stadium", "International Market Place", "Lyon Arboretum", "Ulupō Heiau", "Hawaiʻi Theatre", "Hoʻomaluhia Botanical Garden", "Chinatown", "Kakaʻako murals|POW WOW murals", "Diamond Head Lighthouse", "Waikīkī Natatorium|Natatorium", "Hilton Hawaiian Village|Rainbow Tower"],
      ["Puʻu o Mahuka Heiau", "Kūkaniloko|birthstones", "Washington Place", "Mission Houses", "ʻIolani Barracks", "Kāneʻākī Heiau", "Liliʻuokalani Botanical Garden", "Hawaiʻi State Art Museum", "Honolulu Museum of Art", "Ala Wai Canal|Ala Wai", "Spitting Cave", "Pele's Chair", "Halona Point", "Kahuku Point", "Sacred Falls|Kaliuwaʻa", "Ko Olina Lagoons", "Hawaiʻi Convention Center", "Pacific Aviation Museum", "Bowfin|USS Bowfin", "Haleʻiwa Bridge|Rainbow Bridge", "Matsumoto Shave Ice", "Haʻikū Stairs|Haiku Stairs|Stairway to Heaven", "Turtle Bay Resort", "Lānaʻi Lookout|Lanai Lookout", "Makapuʻu Lookout", "Kualoa Regional Park", "Leonard's Bakery", "Kakaʻako Waterfront Park", "Skyline|Honolulu rail", "Hukilau Marketplace", "Wet'n'Wild|Wet n Wild", "Honolulu Hale", "Father Damien statue", "Queen Liliʻuokalani statue", "Duke Kahanamoku Lagoon"]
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
      ["Mākaha", "Honolua Bay|Honolua", "Off the Wall", "Backdoor", "Velzyland|V-Land", "Ala Moana Bowls|Bowls", "Rocky Point", "Laniakea|Lanis", "Queens", "Canoes", "Diamond Head", "Sandy Beach|Sandys", "Populars|Pops"],
      ["Hoʻokipa", "Hanalei Bay|Hanalei", "Log Cabins", "Rockpiles", "Pūpūkea", "Chuns|Chuns Reef", "Kewalos", "Point Panic", "Makapuʻu", "Puaʻena Point", "Leftovers", "Gas Chambers", "Tunnels", "Māʻalaea", "Lahaina Harbor"],
      ["Himalayas", "Avalanche", "Turtle Bay|Kuilima", "Phantoms", "Second Reef", "Threes|Number Threes", "Publics", "Kaisers", "Tracks", "Pine Trees", "Banyans", "Honoliʻi", "Pākalas", "Mantokuji", "Ehukai", "Freshwater", "Yokohama", "Kalihiwai", "Kammieland|Kammies", "Lahaina Breakwall|Breakwall", "Launiupoko", "Thousand Peaks", "Pavilions|Pavils", "PK's|PKs", "Polihale", "Majors Bay", "Kahaluʻu Bay|Kahaluu", "Lyman's|Lymans", "Rice Bowl", "Tonggs", "Cliffs", "Suicides", "Fours", "Concessions"]
    ]
  },
  {
    q: "Name a Hawaiian god, goddess or legendary figure",
    t: [
      ["Pele", "Māui"],
      ["Kāne", "Kū", "Lono", "Kanaloa", "Hiʻiaka|Hiiakaikapoliopele"],
      ["Laka", "Poliʻahu", "Kamapuaʻa", "Papa|Papahānaumoku", "Wākea", "Hina", "Menehune", "Haumea", "Nightmarchers|huakaʻi pō"],
      ["Kūʻula", "Kapo", "Nāmaka|Nāmakaokahaʻi", "Lilinoe", "Kamohoaliʻi", "Milu", "Kūkaʻilimoku", "Lohiʻau"],
      ["Kalaipāhoa", "Ukanipō", "Kanehekili", "Moʻoaliʻi", "Lāʻieikawai", "Kawelo", "Kahinaliʻi", "Waka", "Hāloa", "Kāneʻapua", "Pāʻao", "Kahaʻi", "Kahoʻāliʻi", "Ai-laʻau|Ailaau", "Moʻo|lizard", "Hinaikamalama", "ʻAukelenuiaʻikū", "Kalamainuʻu|Kalamainuu", "Laʻamaomao|Laamaomao", "Uli", "Kauhuhu", "Kaʻahupāhau|Kaahupahau", "Lonomakua", "Moʻoinanea|Mooinanea", "Keaomelemele"]
    ]
  },
  {
    q: "Name a valley in Hawaiʻi",
    t: [
      ["Waipiʻo|Waipio Valley", "ʻĪao|Iao Valley"],
      ["Mānoa", "Kalalau", "Waimea Valley|Waimea", "Kaʻaʻawa|Kaaawa Valley|Kualoa"],
      ["Pololū", "Mākua", "Nuʻuanu", "Hālawa", "Waiheʻe", "Kalihi", "Pālolo", "Moanalua", "Hanalei", "Kahana", "Haʻikū"],
      ["Waimanu", "Wailau", "Pelekunu", "Maunawili", "Mākaha", "Lumahaʻi", "Wainiha", "Honopū", "Nuʻalolo", "Kahakuloa", "Waikolu", "Waiāhole", "Waikāne", "Kīpahulu", "Kaupō Gap|Kaupō"],
      ["Honokāne", "Waikapū", "Olowalu", "Ukumehame", "Honokohau", "Hanakāpīʻai", "Hanakoa", "Kalawao", "Wailua", "Niu", "Kuliʻouʻou", "Aina Haina", "Waialae Iki", "Kamananui", "Hanapēpē", "Wailupe", "Kamilo Nui"]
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
      ["Clyde Aikau", "Rabbit Kekai", "George Freeth", "Brian Keaulana", "Buffalo Keaulana", "Dane Kealoha", "Keala Kennelly", "Ezekiel Lau", "Coco Ho", "Seth Moniz", "Barry Kanaiaupuni", "Brock Little", "Kalani Robb", "Fred Patacchia", "Barron Mamiya", "Luke Shepardson", "Paige Alms", "Kelia Moniz", "Malia Manuel", "Tatiana Weston-Webb", "Bettylou Sakura Johnson"],
      ["Joey Cabell", "Ben Aipa", "Reno Abellira", "Larry Bertlemann", "Eddie Rothman", "Shawn Briley", "Billy Kemper", "Ian Walsh", "Shane Dorian", "Nathan Florence", "Ivan Florence", "Pancho Sullivan", "Myles Padaca", "Liam McNamara", "Wendell Aoki", "Kalani Chapman", "Koa Rothman", "Eli Olson", "Kalani David", "Dave Kalama", "Josh Moniz", "Imaikalani deVault", "Landon McNamara", "Kala Alexander", "Kainoa McGee", "Kai Barger"]
    ]
  },
  {
    q: "Name a Pidgin word or phrase",
    t: [
      ["Da kine|dakine|dah kine", "Brah|bruddah|braddah|bradda|bra|bruh", "Howzit|howzit brah|howz it", "Shoots|shootz|shoot|shoots den|k shoots"],
      ["Grindz|grinds|grind", "Choke|choke kine", "Pau hana", "Broke da mouth|broke da mout|broke the mouth|broke da mouf", "Slippahs|slippers|slippas|rubbah slippahs|rubber slippers|rubbah slippah", "Bumbye|bumbai|bumbye you cry", "Rajah|rajah dat|roger dat|roger that", "Chee hoo|cheehoo|chee", "Yessah|yessa|yessir|yessuh", "Talk story|talking story"],
      ["Chicken skin", "Stink eye", "Lidat|li dat|l'dat|like dat|li'dat|like that", "Hamajang|hammajang|hemajang", "Small kine", "Mo bettah|mo betta|more better|bettah", "Pau|all pau|pau already", "Aunty|auntie", "Unko|uncle|unks|uncs", "Cuz|cuzin|cousin", "Laters|laydahs|latahs|latahz", "Hawaiian time|island time", "Shaka|shaka brah", "Coconut wireless", "Ho brah|ho|eh brah|eh", "Garans|garans ballbarans|guarans|garanz", "No can", "Try wait", "Beef|like beef|you like beef", "Kanak attack|kanaks|kanak", "Small kid time", "Lolo|lolo buggah", "Buggah|buggahs|da buggah", "Fo real|fo reals|for real", "Fo sho|fo shua|foshua|fo sure", "K den|kay den|okay den|kden", "Aurite|aight|awright", "Tanks|tanks eh|tanks ah", "Junk|junk kine", "Stay|stay cruise", "Cruise|cruising", "Holoholo|holo holo", "Hana hou", "No worry|no worries|no worry beef curry", "Sistah|sista", "Tita", "Moke", "Bachi", "Akamai"],
      ["Kolohe", "Pupule", "Shishi", "Bocha|bocha time", "Cockaroach|cockaroached|cockroach", "Bus up|bus' up|buss up", "Bus laugh|bus out laughing|bus out", "Make ass|make A|make one ass", "Ass why|dass why|thats why", "Ass right|dass right|dassit|dass it|ass it", "Chance um|chance 'em|chance em", "Geev um|geev 'em|geevum|give um", "Ainokea|ai no kea|I no care", "Uku pile|ukupile|uku", "Plenny|planny", "Nuff|nuff already|enuff", "Mean|das mean|mean brah", "Cherreh|cherry", "Local kine|dis kine|dat kine|all kine|any kine", "Irrah|irrahz|irraz|irritaz", "Hanabata|hanabata days", "Mento|mental", "Fut|futs", "Green bottle|green bottles", "Pakalolo|pakalōlō", "B-52 bombah|B52|bombah", "Scrap|you like scrap", "Scosh|skosh|sukoshi", "Tantaran", "Spahk|spock|spahk dat", "Scoops", "Niele", "Manini", "Babooz|babooze", "Aisos|aysus|ay sus", "Bambucha|banbucha", "Pilau", "Hauna", "Nah nah nah|nah nah|j/k", "Bodda you|bodda you or wat", "Wassamatta you|wassamatta", "Nevah mind|nevamind|nevah", "No act|stop act", "No make li dat|no make", "Go fo broke|go for broke", "Stuffs", "Side|dis side|dat side", "Ova dea|ovah dea|ova dere", "Okole maluna|okolemaluna", "Hoʻomalimali|hoomalimali", "Talk stink", "Make shame|shame shame"],
      ["Kapakahi", "Hemo", "Bolo head", "Menpachi eyes|mempachi eyes", "Chawan cut", "Obake", "Benjo", "Abunai", "Tabi|tabis", "Zori|zoris", "High makamaka|hi makamaka|makamaka", "Poho", "Huhu|huhū", "Pilikia", "Puka", "Hakum|how come", "Daikon legs", "Shibai", "Sukebe", "Bakatare|baka", "Habut", "Hilahila", "Hoʻokano|hookano", "Kapulu", "Big waha|waha", "ʻŌpala|opala", "Ehu|ehu hair", "Bango", "Luna", "Kaukau|kau kau", "Kaukau tin|kau kau tin", "Lickens|lickins", "Make die dead", "Fo real kine", "Whatevahs|whatevas", "Stay go", "Wen", "Like|you like go|jalike", "One", "Bin", "Blalah|blala|bla", "Da Bus|TheBus", "Chop suey", "Mahalos", "Pidgin to da max", "Lua|go lua"]
    ]
  },
  {
    q: "Name a Hawaiian or Pidgin greeting, saying or phrase",
    t: [
      ["Aloha", "Mahalo", "Howzit|howzit brah|howz it", "Shoots|shootz|shoot|shoots den"],
      ["Mele Kalikimaka", "Aloha kakahiaka", "E komo mai", "A hui hou", "Mahalo nui loa|mahalo nui", "Hauʻoli Makahiki Hou|hauoli makahiki hou", "Yessah|yessa|yessir|yessuh", "Chee hoo|cheehoo|chee", "Rajah|rajah dat|roger dat|roger that", "Laters|laydahs|latahs|latahz", "Eh brah|ho brah|wassup brah", "Hana hou", "Aloha Friday"],
      ["Aloha au iā ʻoe|aloha au ia oe", "ʻAʻole pilikia|aole pilikia", "Aloha nui loa", "Hauʻoli lā hānau|hauoli la hanau", "Pehea ʻoe|pehea oe", "Aloha ahiahi", "Mālama pono|malama pono|e malama pono", "K den|kay den|okay den", "Fo real|fo reals", "Fo sho|fo shua|fo sure", "No worry|no worries|no worry beef curry", "Tanks eh|tanks|tanks ah", "Ass why|dass why", "Ass right|dass right|dassit|ass it", "Shaka|hang loose", "Broke da mouth|broke da mout", "Try wait", "Bumbye|bumbai", "Garans|garans ballbarans", "Mo bettah|mo betta", "Hele on", "Okole maluna|okolemaluna", "Talk story", "Da kine|dakine"],
      ["Maikaʻi|maikai|maikaʻi nō", "Aloha awakea", "E kala mai|e kala mai iaʻu", "Ua mau ke ea o ka ʻāina i ka pono|ua mau ke ea", "Hoʻomaikaʻi|hoomaikai", "ʻO wai kou inoa|o wai kou inoa", "Pōmaikaʻi|pomaikai", "A hui hou kākou|a hui hou kakou", "Aloha ʻoe|aloha oe", "Hele mai", "Ke Akua pū|ke akua pu", "Chance um|chance 'em", "No act|stop act", "No make li dat|no make", "Nevah mind|nevamind", "Wassamatta you|wassamatta", "Ainokea|I no care", "Bodda you|bodda you or wat", "Like beef|you like beef", "Go fo broke|go for broke", "Small kid time", "Ho da hot|ho da", "Auwē|aue|auwe", "Aisos|ay sus|aysus", "Mahalo plenty|mahalo plenny"],
      ["ʻAʻohe hana nui ke alu ʻia|aohe hana nui ke alu ia", "I ka wā ma mua, ka wā ma hope|i ka wa ma mua ka wa ma hope", "ʻIke aku, ʻike mai|ike aku ike mai", "He aliʻi ka ʻāina|he alii ka aina", "E ola mau ka ʻōlelo Hawaiʻi|e ola mau", "Holo mua|e holo mua", "Kūlia i ka nuʻu|kulia i ka nuu", "Aloha kekahi i kekahi", "Pehea kou lā|pehea kou la", "E kipa mai", "Ua ola loko i ke aloha|ua ola loko", "Lawe i ka maʻalea|lawe i ka maalea", "ʻAʻohe pau ka ʻike i ka hālau hoʻokahi|aohe pau ka ike", "Hoʻi hou|hoi hou", "Mahalo ke Akua", "Hakum|how come", "Jalike|j'like|you like go", "Ass how", "Ass wat|ass what", "Nuff already|nuff", "Make ass", "Pau already|all pau", "Stay cruise", "Bumbye you cry"]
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
      ["Bon dance|Obon|Bon festival|bon odori", "Lantern Floating|Toro nagashi", "Girls' Day|Hinamatsuri", "Boys' Day|Kodomo no hi|Childrens Day", "Chinese New Year|Lunar New Year", "Honolulu Festival", "Punahou Carnival", "Kona Coffee Festival|Kona Coffee Cultural Festival", "Hawaiʻi Food and Wine Festival|Food and Wine Festival", "Honolulu City Lights", "Spam Jam|Waikiki Spam Jam", "New Year's firecrackers|firecrackers"],
      ["Narcissus Festival", "Okinawan Festival", "Prince Lot Hula Festival|Prince Lot", "Queen Liliʻuokalani Keiki Hula|Keiki Hula", "King Kamehameha Hula Competition", "Pan-Pacific Festival|Pan Pacific Festival", "Duke's OceanFest|Duke Kahanamoku OceanFest|OceanFest", "Made in Hawaiʻi Festival|Made in Hawaii Festival", "Hawaiʻi International Film Festival|HIFF", "ʻUkulele Festival|International Ukulele Festival", "Slack Key Festival|Slack Key Guitar Festival", "Lā Kūʻokoʻa|La Kuokoa|Hawaiian Independence Day", "Lā Hoʻihoʻi Ea|La Hoihoi Ea|Sovereignty Restoration Day", "Kamehameha Day Parade|Floral Parade", "Honolulu Pride|Pride", "Maui Fair", "50th State Fair|State Fair", "Pearl Harbor Day|December 7"],
      ["Ka Hae Hawaiʻi Day|Hawaiian Flag Day", "Queen Liliʻuokalani's Birthday|Liliuokalani Day", "Eō e Emalani|Emalani Festival", "Hāmākua Sugar Days|Sugar Days", "Kōloa Plantation Days|Koloa Plantation Days", "Lānaʻi Pineapple Festival|Pineapple Festival", "Mokihana Festival|Kauai Mokihana Festival", "Heiva I Kauaʻi|Heiva", "Kaʻū Coffee Festival|Kau Coffee Festival", "Ka Hula Piko|Molokai Ka Hula Piko", "Hoʻokuʻikahi|Hookuikahi", "Korean Festival", "Waimea Cherry Blossom Festival|Cherry Blossom Festival", "Mochitsuki|mochi pounding", "Kauaʻi Chocolate and Coffee Festival", "Hawaiʻi Island Festival of Birds", "Rizal Day", "Flores de Mayo|Santacruzan", "Hawaiʻi County Fair", "Kauaʻi County Farm Bureau Fair", "Mōʻiliʻili Summer Fest", "Waimea Town Celebration", "Haleʻiwa Arts Festival", "Wahiawā Pineapple Festival|Wahiawa Pineapple Festival", "Kona Brewers Festival"]
    ]
  },
  {
    q: "Name an ethnic group that shaped local culture in Hawaiʻi",
    t: [
      ["Native Hawaiian|Hawaiian|Kanaka Maoli|Kānaka", "Japanese"],
      ["Chinese", "Filipino", "Portuguese", "Korean", "Samoan"],
      ["Okinawan|Uchinanchu", "Puerto Rican|Borinkee|Boricua", "Tongan", "Haole|Caucasian", "Vietnamese", "Micronesian"],
      ["Chuukese", "Marshallese", "Tahitian", "Thai", "Laotian", "Spanish", "African American|Black", "Mexican|vaquero", "Ilocano"],
      ["Visayan|Bisaya", "Pohnpeian", "Kosraean", "Palauan", "Yapese", "Norwegian", "German", "Russian", "Fijian", "Māori|Maori", "Azorean|Madeiran", "Cantonese|Punti", "Hakka", "Tagalog", "Marquesan", "Gilbertese|I-Kiribati"]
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
      ["Sid Fernandez|El Sid", "Ron Darling", "Takamiyama|Jesse Kuhaulua", "Kaʻimi Fairbairn|Kaimi Fairbairn|Fairbairn", "Max Unger|Unger", "Tyson Alualu|Alualu", "Jesse Sapolu|Sapolu", "Russ Francis", "Mosi Tatupu|Tatupu", "Dominic Raiola|Raiola", "Kirby Yates", "Mike Lum", "Lenn Sakata|Sakata", "Brad Tavares|Tavares", "Clay Stanley", "Kila Kaʻaihue|Kila Kaaihue|Kaaihue", "Natasha Kai", "Ilima-Lei Macfarlane", "Brian Ching"],
      ["Mark Tuinei|Tuinei", "Kurt Gouveia|Gouveia", "Ashley Lelie|Lelie", "Chad Owens", "Kimo von Oelhoffen|von Oelhoffen", "Maʻa Tanuvasa|Maa Tanuvasa|Tanuvasa", "Al Harris", "Samson Satele|Satele", "Charlie Hough|Hough", "Tyler Yates", "Joey Meyer", "Kamalei Correa", "Kamu Grugier-Hill|Grugier-Hill", "Wayne Hunter", "Itula Mili|Mili", "Chris Naeole|Naeole", "Adrian Murrell|Murrell", "Shawn Lauvao|Lauvao", "Kealoha Pilares|Pilares", "Rich Miano|Miano", "Yancy Medeiros", "Kani Kauahi", "Vince Manuawai|Manuawai", "Hauʻoli Kikaha|Hauoli Kikaha|Kikaha", "Robyn Ah Mow|Robyn Ah Mow-Santos", "Jordan Yamamoto", "Kean Wong", "Jerome Williams", "Brandon League", "Bronson Sardinha", "Onan Masaoka", "Kendall Grove", "Derrick Low", "Kawika Shoji", "Erik Shoji", "Tadd Fujikawa", "Dean Wilson", "David Ishii", "Ikaika Alama-Francis", "Maʻake Kemoeatu|Maake Kemoeatu"]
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
      ["Roosevelt", "McKinley", "Kalani", "Kaiser", "Moanalua", "Castle", "Kailua", "Kaimukī|Kaimuki", "Leilehua", "Waipahu", "Campbell", "Damien|Damien Memorial", "Mid-Pacific|Mid Pac|MidPac|Mid-Pacific Institute", "Hilo High|Hilo", "Baldwin", "Maui High|Maui"],
      ["Kapolei", "Waiʻanae|Waianae", "Nānākuli|Nanakuli", "Radford", "ʻAiea|Aiea", "Pearl City", "Kalāheo|Kalaheo", "Waialua", "Sacred Hearts|Sacred Hearts Academy", "Saint Andrew's Priory|Priory|St Andrews", "Maryknoll", "Hawaiʻi Baptist Academy|HBA", "Lahainaluna", "King Kekaulike", "Kealakehe", "Konawaena", "Waiākea|Waiakea", "Kapaʻa|Kapaa", "Kauaʻi High|Kauai High|Kauai", "Waimea High|Waimea", "Hawaiʻi Preparatory Academy|HPA|Hawaii Prep", "Seabury Hall", "Kamehameha Maui", "Kamehameha Hawaiʻi|Kamehameha Hawaii|Kamehameha Keaau", "Molokaʻi High|Molokai", "Olomana", "Pac-Five|Pac Five"],
      ["Honokaʻa|Honokaa", "Kohala", "Kaʻū|Kau", "Pāhoa|Pahoa", "Keaʻau|Keaau", "Lānaʻi High|Lanai", "Hāna|Hana High", "Kulanihākoʻi|Kulanihakoi", "Niʻihau|Niihau School", "Island Pacific Academy|IPA", "Le Jardin|Le Jardin Academy", "Hanalani", "Hawaiian Mission Academy|HMA", "Christian Academy", "Kaimukī Christian|Kaimuki Christian", "La Pietra", "Academy of the Pacific", "ASSETS|ASSETS School", "Pacific Buddhist Academy", "Varsity International", "Honolulu Waldorf|Waldorf", "Friendship Christian", "Lanakila Baptist", "DreamHouse|DreamHouse Ewa Beach", "American Renaissance Academy", "Myron B. Thompson Academy", "Hawaii Technology Academy|HTA", "University Laboratory School|Lab School|ULS", "Island School", "Kahili Adventist", "Kīhei Charter|Kihei Charter", "Maui Preparatory Academy|Maui Prep", "Saint Anthony|St Anthony", "Kaʻahumanu Hou Christian|Kaahumanu Hou", "Hualalai Academy", "Makua Lani|Makua Lani Christian", "Parker School", "Saint Joseph|St Joseph", "Christian Liberty Academy", "Ke Kula ʻo ʻEhunuikaimalino|Ehunuikaimalino", "Connections|Connections Charter", "Hawaiʻi Academy of Arts and Sciences|HAAS", "Ke Ana Laʻahana|Ke Ana Laahana", "Ke Kula ʻo Nāwahīokalaniʻōpuʻu|Nawahi|Nawahiokalaniopuu", "Laupāhoehoe|Laupahoehoe", "West Hawaiʻi Explorations Academy|WHEA", "Kanu o ka ʻĀina|Kanu", "Kua o ka Lā|Kua o ka La", "Hālau Kū Māna|Halau Ku Mana", "Hakipuʻu Learning Center|Hakipuu", "Ke Kula Kaiapuni ʻo Ānuenue|Anuenue"]
    ]
  },
  {
    q: "Name a restaurant or food spot in Hawaiʻi",
    t: [
      ["Zippy's|Zippys", "L&L|L&L Hawaiian Barbecue|L and L|L&L Drive-Inn"],
      ["Leonard's|Leonard's Bakery|Leonards", "Rainbow Drive-In|Rainbow Drive In", "Matsumoto|Matsumoto Shave Ice", "Giovanni's|Giovanni's Shrimp Truck|Giovannis", "Ted's Bakery|Teds"],
      ["Helena's|Helena's Hawaiian Food", "Liliha Bakery|Liliha", "Ono Seafood", "Duke's|Duke's Waikiki", "Marugame Udon|Marugame|Marukame", "Cafe 100", "Mama's Fish House|Mamas Fish House", "Highway Inn", "Side Street Inn|Side Street", "Kono's|Konos", "Island Snow", "Waiola|Waiola Shave Ice", "Kamehameha Bakery", "Yummy|Yummy Korean BBQ", "Teddy's|Teddy's Bigger Burgers", "Eggs 'n Things|Eggs n Things", "Roy's|Roys"],
      ["Nico's|Nico's Pier 38|Nicos", "Fort Ruger Market|Ruger Market", "Hamura Saimin|Hamura's|Hamuras", "Puka Dog", "Tanioka's|Taniokas", "Alicia's Market|Alicias", "Fukuya", "Pioneer Saloon", "Ken's House of Pancakes|Ken's", "Tex Drive In|Tex", "Pipeline Bakeshop|Pipeline Bakery", "Kahuku shrimp truck|Fumi's|Romy's|Kahuku shrimp", "Uncle Clay's|Uncle Clay's House of Pure Aloha", "Masa & Joyce|Masa and Joyce", "Kakaʻako Kitchen|Kakaako Kitchen", "Big City Diner", "Mitsu-Ken|Mitsuken", "Shimazu|Shimazu Shave Ice", "Ige's|Iges", "Haleʻiwa Joe's|Haleiwa Joes", "Kua ʻĀina|Kua Aina", "Koko Head Cafe", "Musubi Cafe Iyasume|Iyasume", "Moke's|Mokes Bread and Breakfast", "Cinnamon's|Cinnamons", "Boots & Kimo's|Boots and Kimos", "Bubbies", "Chun Wah Kam", "Merriman's|Merrimans", "Shiro's Saimin Haven|Shiros", "Yama's Fish Market|Yamas", "Young's Fish Market|Youngs", "Diamond Head Market", "Pāʻia Fish Market|Paia Fish Market"],
      ["Waiāhole Poi Factory|Waiahole Poi Factory", "Sugoi|Sugoi Bistro", "Kahai Street Kitchen", "Hawaiian Style Cafe", "Tamashiro Market", "Fatboy's|Fatboys", "Ethel's Grill|Ethels", "Sam Sato's|Sam Satos", "Komoda|Komoda Store|Komoda Bakery", "Two Ladies Kitchen", "Kanemitsu Bakery|Kanemitsu|Molokai hot bread", "Cafe Pesto", "Da Poke Shack", "Nisshodo|Nisshodo Candy", "Ono Hawaiian Foods", "Mitsuba|Mitsuba Delicatessen", "Kim Chee II|Kim Chee 2", "Sing Cheong Yuan|Sing Cheong", "Royal Kitchen", "Gulick Delicatessen|Gulick Deli", "Kaimukī Superette|Kaimuki Superette", "Maguro Brothers", "Sweet Home Waimānalo|Sweet Home Waimanalo", "Goma Tei", "Agu Ramen|Agu", "Ramen Nakamura", "Lanikai Juice", "Char Hung Sut", "Palace Saimin", "Haili's|Hailis Hawaiian Food", "Ahi Assassins", "Fresh Catch", "Tasty Crust", "Da Kitchen", "Aloha Mixed Plate", "Tin Roof", "Star Noodle", "JoJo's Shave Ice|JoJos"]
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
      ["Diamond Bakery|Diamond Bakery crackers", "Crazy Shirts", "Hilo Hattie", "Local Motion", "Kauaʻi Kookie|Kauai Kookie", "Noh Foods|Noh", "Lion Coffee", "Honolulu Cookie Company|Honolulu Cookie", "Maui Brewing|Maui Brewing Co", "Hawaiian Springs", "ABC Stores|ABC", "Hawaiian Kettle chips|Hawaiian chips", "Kitch'n Cook'd|Kitchn Cookd", "POG|passion orange guava", "Bank of Hawaii|Bankoh", "Matson"],
      ["Reyn Spooner|Reyn's|Reyns", "Kahala|Kahala shirts", "Sig Zane|Sig Zane Designs", "Ola Brew", "Waialua Chocolate|Waialua", "Mānoa Chocolate|Manoa Chocolate", "Hawaiian Vintage Chocolate", "Shaka Tea", "Ono Pops", "Aloha Maid", "Maui Gold|Maui Gold pineapple", "Kauaʻi Coffee|Kauai Coffee", "Kō Hana|Ko Hana|Ko Hana Rum", "Ocean Vodka", "Honolulu Beerworks", "Lanikai Brewing", "First Hawaiian Bank|FHB", "Hawaiian Electric|HECO", "Aloha Airlines", "OluKai", "Island Slipper", "Honolulu Coffee"],
      ["Kaʻū coffee|Kau coffee", "Volcano Island Honey", "Aliʻi Kula Lavender|Alii Kula Lavender", "Maui Wine", "Island Princess", "Hāmākua Mushrooms|Hamakua Mushrooms", "Kahuku Farms", "Waialua Soda Works|Waialua Soda", "Hilo Homemade Ice Cream", "Lappert's|Lapperts", "Tropical Dreams", "Big Island Bees", "Love's Bakery|Loves Bakery", "Meadow Gold|Meadow Gold Hawaii", "Aloha Tofu", "Yick Lung", "Tutuvi", "Kona Red", "Molokaʻi Sea Salt|Molokai salt", "Young Brothers", "Servco", "Hawaiian Telcom|Hawaiian Tel", "Haleakalā Dairy|Haleakala Dairy", "Hawaiian Chip Company"]
    ]
  },
  {
    q: "Name a movie or TV show set or filmed in Hawaiʻi",
    t: [
      ["Hawaii Five-0|Hawaii Five-O|Five-0|Five O", "Lilo & Stitch|Lilo and Stitch|Stitch"],
      ["Jurassic Park", "Lost", "50 First Dates|Fifty First Dates", "Blue Crush", "Magnum P.I.|Magnum PI|Magnum", "The White Lotus|White Lotus", "Forgetting Sarah Marshall"],
      ["Blue Hawaii", "The Descendants|Descendants", "Pearl Harbor", "From Here to Eternity", "Soul Surfer", "Dog the Bounty Hunter", "Jumanji|Jumanji Welcome to the Jungle", "Raiders of the Lost Ark|Raiders", "Kong: Skull Island|Kong Skull Island", "Chief of War", "Just Go With It", "Jurassic World", "Tropic Thunder", "Godzilla", "Aloha", "Finding ʻOhana|Finding Ohana"],
      ["North Shore", "Tora! Tora! Tora!|Tora Tora Tora", "South Pacific", "Hawaii (1966)|Hawaii", "Six Days Seven Nights|Six Days, Seven Nights", "Pirates of the Caribbean: On Stranger Tides|On Stranger Tides", "Battleship", "Catching Fire|Hunger Games Catching Fire", "Waterworld", "Hawaiian Eye", "Snakes on a Plane", "Gilligan's Island", "Paradise, Hawaiian Style|Paradise Hawaiian Style", "Baywatch Hawaii", "Doogie Kameāloha|Doogie Kamealoha", "Princess Kaiulani", "Midway", "Hawaii Life"],
      ["Rescue: HI-Surf|Rescue HI-Surf|Rescue Hi Surf", "The Byrds of Paradise|Byrds of Paradise", "Picture Bride", "Molokai: The Story of Father Damien|Molokai", "King Kong (1976)|King Kong", "Donovan's Reef", "Gidget Goes Hawaiian", "Aloha from Hawaii|Elvis Aloha from Hawaii", "Honeymoon in Vegas", "A Perfect Getaway", "Kumu Hina", "Hawaii's Last Queen", "Waikiki Wedding", "Ride the Wild Surf", "Da Braddahs", "Hawaiian: The Legend of Eddie Aikau|Legend of Eddie Aikau", "Kona Coast", "Windtalkers", "In Harm's Way", "The Hawaiians", "Big Jim McLain", "Jake and the Fatman", "One West Waikiki", "Tour of Duty", "Island Son", "Kapaemahu", "Waikiki"]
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
      ["Māmane|mamane", "ʻAʻaliʻi|aalii", "Lehua mamo", "Kupukupu|kupukupu fern", "ʻUkiʻuki|ukiuki", "Halapepe", "Pua aloalo|hibiscus", "Akulikuli", "Wiliwili|wiliwili seed", "Mānele|manele|soapberry", "Kukui blossom", "ʻŌhelo|ohelo", "Lei niho palaoa|niho palaoa"]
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
  },
  {
    q: "Name a truck or car you see all over Hawaiʻi",
    t: [
      ["Toyota Tacoma|Tacoma|Taco", "Toyota 4Runner|4Runner|Forerunner"],
      ["Toyota Tundra|Tundra", "Jeep Wrangler|Wrangler|Jeep", "Chevy Silverado|Silverado", "Ford F-150|F-150|F150", "Ram|Dodge Ram|Ram 1500"],
      ["Ford Raptor|Raptor", "Nissan Frontier|Frontier", "Toyota Land Cruiser|Land Cruiser", "FJ Cruiser|FJ", "Lexus GX|GX", "Ford Bronco|Bronco", "Honda Civic|Civic", "Toyota Corolla|Corolla", "Toyota Sienna|Sienna", "Toyota Camry|Camry", "Toyota Prius|Prius", "Tesla|Tesla Model Y|Model Y", "Toyota RAV4|RAV4"],
      ["Nissan Titan|Titan", "Chevy Colorado|Colorado", "Jeep Gladiator|Gladiator", "Ford Ranger|Ranger", "Toyota Sequoia|Sequoia", "Nissan Xterra|Xterra", "Prerunner|Tacoma Prerunner", "Toyota T100|T100", "Honda Element|Element", "Honda Odyssey|Odyssey", "Scion xB|xB", "Toyota Hilux|Hilux", "Toyota Pickup|Toyota truck|22R", "GMC Sierra|Sierra", "Mitsubishi Montero|Montero", "Isuzu Trooper|Trooper"],
      ["Datsun pickup|Datsun|Datsun 620", "Mitsubishi Mighty Max|Mighty Max", "Isuzu Rodeo|Rodeo", "Nissan Hardbody|Hardbody", "Suzuki Samurai|Samurai", "Geo Tracker|Tracker", "Land Cruiser FJ40|FJ40", "Mazda B2000|Mazda pickup", "Scion tC|tC", "Toyota Cressida|Cressida", "Toyota Hiace|Hiace", "Toyota Previa|Previa", "Nissan Pathfinder|Pathfinder", "Mitsubishi Delica|Delica", "Kei truck|Japanese mini truck", "Rivian|Rivian R1T"]
    ]
  },
  {
    q: "Name a mod or accessory on a lifted truck in Hawaiʻi",
    t: [
      ["Lift kit|lift", "Big tires|mud tires|tires|off-road tires"],
      ["Stickers|decals", "Tint|window tint|tinted windows", "Light bar|LED light bar", "Rims|wheels|aftermarket rims", "Hawaiian flag|Hawaii flag"],
      ["Hawaii's Finest sticker|Hawaiis Finest", "808 sticker|808", "Surf rack|soft racks|surfboard", "Exhaust|loud exhaust|custom exhaust", "Subwoofer|subs|speakers", "Rod holder|fishing rods|fishing poles", "Shaka decal|shaka sticker", "Leveling kit", "Fender flares", "Aftermarket bumper|bumper", "Lowered|lowered truck|drop kit"],
      ["Dog box|hunting dog box|pig dogs", "Crossover toolbox|toolbox", "Upside-down Hawaiian flag|Kanaka Maoli flag", "Kū Kiaʻi Mauna sticker|Ku Kiai Mauna", "Rock lights", "Snorkel", "Bed rack", "Tonneau cover|tonneau", "Lei on the mirror|ti leaf lei on mirror|plumeria on mirror", "Dashboard hula girl|hula girl", "Ice chest|cooler", "Tailgate pad", "Island sticker|Molokai sticker|Maui sticker", "School sticker|alumni sticker"],
      ["Plasti Dip|plastidip", "Chrome delete|blackout", "Rooftop tent|roof top tent", "Overland rack", "Spray-in bedliner|bedliner", "Air bags|bagged", "Train horn", "Ditch lights", "Rear camber kit|camber", "Fitted sticker|In4mation sticker", "Slippers on the dash|rubber slippers on the dash", "Ulua rods|ulua rod holder"]
    ]
  },
  {
    q: "Name a clothing or streetwear brand from Hawaiʻi",
    t: [
      ["Hawaii's Finest|Hawaiis Finest|HF", "Local Motion"],
      ["In4mation|IN4MATION|In4mation Hawaii", "Fitted|Fitted Hawaii", "Crazy Shirts", "HIC|Hawaiian Island Creations", "Reyn Spooner|Reyn's"],
      ["Salvage Public", "Town & Country|T&C|Town and Country", "Sig Zane|Sig Zane Designs", "Kahala", "Tori Richard", "Manaola", "Kealopiko", "Mahina", "Acacia", "Hilife|Hi Life", "Defend Hawaii", "88 Tees", "Roberta Oaks"],
      ["Kini Zamora", "Mamo Howell", "Allison Izu", "Jams World", "Blue Ginger", "Moon Collective", "Slashers", "Nakeʻu Awai|Nakeu Awai", "Tutuvi", "Pualani|Pualani Hawaii", "Hilo Hattie"],
      ["Princess Kaiulani Fashions", "Liberty House", "Iolani Sportswear", "Shaheen's|Alfred Shaheen|Shaheen", "Kamehameha Garment|Kamehameha Sportswear", "Ui-Maikai|Ui Maikai"]
    ]
  },
  {
    q: "Name a slipper (flip-flop) brand locals wear",
    t: [
      ["Locals|Locals slippers", "OluKai|Olukai"],
      ["Rainbow|Rainbows", "Island Slipper", "Havaianas", "Reef"],
      ["Scott|Scott Hawaii", "Nike slides|Nike|slides", "Crocs", "Hari Mari", "Sanuk", "Teva", "Adidas slides|Adidas|Adilette", "Birkenstock|Birks"],
      ["Hoka|Hoka Ora", "Oofos", "Quiksilver", "Billabong", "Volcom", "Hurley", "Chacos|Chaco"],
      ["Cobian", "Flojos", "Ipanema", "FitFlop|Fitflop", "Archies", "Bata"]
    ]
  },
  {
    q: "Name something sold at 7-Eleven in Hawaiʻi",
    t: [
      ["Spam musubi|musubi", "Slurpee"],
      ["Manapua|char siu manapua", "Bento", "Big Gulp", "Hot dog|Big Bite", "Spam katsu musubi|katsu musubi"],
      ["Teriyaki chicken bento|teri chicken bento", "Pork hash", "Saimin", "Triangle musubi|onigiri", "Spam egg musubi|deluxe musubi|spam and egg musubi", "Arare", "Hawaiian Sun", "Li hing gummies|li hing candy"],
      ["Curry chicken manapua", "Teriyaki chicken manapua|teri chicken manapua", "Pork and peas bento|pork and peas", "Li hing strawberry belts", "Li hing lemon strips|lemon strips", "Ube Slurpee", "Haupia Slurpee"],
      ["Kūlolo ice cream bar|kulolo ice cream", "Menehune Little Smokies|little smokies and egg", "Tofu musubi|vegan musubi"]
    ]
  },
  {
    q: "Name a food trend or new spot locals are lining up for",
    t: [
      ["Chick-fil-A|Chick fil A", "Boba|bubble tea|milk tea"],
      ["Mochi donuts|mochi donut", "Açaí bowl|acai bowl|acai", "Matcha", "Ube", "Sonic|Sonic Drive-In"],
      ["Pepper Lunch", "Molly Tea", "Paris Baguette", "Hand rolls|hand roll bar|Nori Bar", "Soufflé pancakes|souffle pancakes", "Food hall|Midtown Eats", "BRUG Bakery|Brug", "Korean corn dogs|corn dogs", "Birria|birria tacos", "Hot pot|shabu shabu", "Dubai chocolate", "Smash burgers|smash burger", "Crumbl|Crumbl Cookies"],
      ["Island Vintage Coffee|Island Vintage", "Alan Wong's|Alan Wongs", "Westman Café|Westman", "Banh mi|Sip Café", "Feast|Feast by Jon Matsubara", "Kakigōri|kakigori|Japanese shave ice", "Ube malasada", "Liliha Bakery Waikiki", "Floral tea|flower tea", "Teppanyaki"],
      ["Serg's Mexican Kitchen|Sergs", "Jalapenos 808", "The Park on Keʻeaumoku|Park on Keeaumoku", "Halo halo|halo-halo", "Cheese tea"]
    ]
  },
  {
    q: "Name something locals do on the weekend",
    t: [
      ["Go beach|beach|beach day", "Surf|surfing"],
      ["Fishing", "Barbecue|BBQ|cookout", "Hiking|hike", "Camping|beach camping", "Diving|spearfishing"],
      ["Paddling|canoe paddling", "Pig hunting|hunting", "Potluck|party|family party", "Swap meet|Aloha Stadium Swap Meet", "Costco run|Costco", "Throw net", "Bodyboarding|boogie boarding", "Cliff jumping", "Car meet|truck meet", "Bon dance|bon dancing", "Drive around the island|circle island|cruise"],
      ["Tako diving|squidding|octopus hunting", "ʻOpihi picking|opihi picking", "Torching|night fishing", "Ulua fishing", "Limu picking|seaweed picking", "Crabbing", "Pole fishing", "Grad party|graduation party", "Baby lūʻau|baby luau|first birthday lūʻau", "Kanikapila|jam session", "Shave ice run", "Plate lunch run", "Lay net|netting", "Off-roading|mudding|4x4", "Regatta|canoe regatta"],
      ["Hukilau", "Night market|Honolulu Night Market", "Farmers market|KCC Farmers Market", "Tailgate|UH tailgate", "Imu|kalua pig in the imu|pig roast", "Paddleboarding|SUP|stand up paddle", "Dirt biking|motocross", "Hula practice", "Pickup basketball|park basketball", "Bowling|Aiea Bowl", "Karaoke"]
    ]
  },
  {
    q: "Name something you'd find in a local house",
    t: [
      ["Slippers at the door|slippers|shoes at the door", "Rice cooker"],
      ["Spam", "Furikake", "Shoyu|Aloha Shoyu|soy sauce", "Ice chest|cooler", "Ti plant|ti leaf plant|kī"],
      ["Jalousie windows|jalousies", "Mosquito coil|katori senko", "Lanai", "Carport", "Ceiling fan|fan", "Gecko|geckos", "Bag of rice|50 pound rice|rice bin", "Hawaiian quilt|quilt", "Koa bowl|calabash", "Ice box|fridge", "Mango tree", "Banana tree|banana patch"],
      ["Butsudan|family altar", "DampRid|Damp Rid|dehumidifier", "Roach traps|Combat|cockroach traps", "Hurricane kit|emergency kit", "Plumeria tree", "Lauhala mat", "Aloha shirts|aloha shirt", "Graduation photos|family photo wall", "Old leis|dried leis", "Bag of plastic bags|plastic bags", "Costco size everything|Costco stuff", "Shisa|shisa dogs", "Daruma", "Maneki-neko|lucky cat", "Santo Niño|Santo Nino", "Free calendar|restaurant calendar|bank calendar", "Fishing gear|fishing poles"],
      ["Tatami|tatami mat", "Ofuro", "Bamboo blinds", "Shoe rack", "Garage fridge|second fridge|extra fridge", "Chopsticks|hashi", "Ume jar|umeboshi", "Kim chee jar|kimchi jar", "Pickled mango jar", "Koi pond|fish pond", "Catchment tank|water catchment", "Generator", "Cane knife|machete", "Rubbah slippah pile|slipper pile", "Mochi pounder|usu|kine"]
    ]
  },
  {
    q: "Name a Hawaiʻi hot topic, movement or cause",
    t: [
      ["Maui Strong", "Aloha ʻĀina|aloha aina"],
      ["Kū Kiaʻi Mauna|Ku Kiai Mauna|Protect Mauna Kea|Mauna Kea", "Lahaina Strong", "Red Hill|Shut Down Red Hill", "Keep the Country Country|keep the country country", "Cost of living|housing prices|brain drain"],
      ["Thirty Meter Telescope|TMT", "Hawaiian sovereignty|sovereignty|ea", "Upside-down flag|upside down flag", "Mālama ʻāina|malama aina", "Reef-safe sunscreen|sunscreen ban", "Lahaina rebuild|Lahaina recovery", "Green fee|climate fee|tourist tax", "Overtourism|too many tourists", "Skyline|Honolulu rail|rail", "Plastic bag ban", "Water rights|Ola Ka Wai"],
      ["Protect Kahoʻolawe ʻOhana|PKO|Kahoolawe", "Kalama Valley", "Waiāhole water case|Waiahole", "Mākua|Makua Valley", "Pōhakuloa|Pohakuloa lease", "Hawaiian Home Lands|DHHL|Hawaiian homes waitlist", "Sand Island evictions|Sand Island", "Kapu aloha", "Puʻuhonua o Puʻuhuluhulu|Puuhuluhulu", "Lā Hoʻihoʻi Ea|La Hoihoi Ea", "Short-term rental ban|vacation rentals", "Axis deer|axis deer on Maui", "Rapid ʻōhiʻa death|ohia death", "Coconut rhinoceros beetle|CRB", "Little fire ants|little fire ant"],
      ["Aloha ʻĀina Unity March|unity march", "ʻOnipaʻa|onipaa", "George Helm", "Ka Lāhui Hawaiʻi|Ka Lahui", "Hawaiian Kingdom", "Mauna Kea Stewardship Authority|stewardship authority", "Na Wai ʻEhā|Na Wai Eha", "Kaʻena Point|Kaena", "Kahuku wind turbines|wind turbines", "Turtle Bay|Save Turtle Bay"]
    ]
  },
  {
    q: "Name a middle or intermediate school in Hawaiʻi",
    t: [
      ["Punahou", "Kamehameha|Kamehameha Schools", "ʻIolani|Iolani"],
      ["Kalākaua Middle|Kalakaua|King David Kalakaua Middle", "Stevenson Middle|Stevenson|Robert Louis Stevenson", "Niu Valley Middle|Niu Valley", "Moanalua Middle", "Kailua Intermediate", "ʻAiea Intermediate|Aiea Intermediate", "Washington Middle|Washington", "Mililani Middle", "Kaimukī Middle|Kaimuki Middle", "Mid-Pacific|Mid Pac", "Saint Louis|St Louis"],
      ["Highlands Intermediate|Highlands", "Central Middle|Central", "Dole Middle|Dole|Sanford B. Dole", "Kawananakoa Middle|Kawananakoa", "Jarrett Middle|Jarrett", "Aliamanu Middle|Aliamanu Intermediate|Aliamanu", "Wheeler Middle|Wheeler", "Wahiawā Middle|Wahiawa Middle", "Waipahu Intermediate", "Kapolei Middle", "ʻIlima Intermediate|Ilima", "ʻEwa Makai Middle|Ewa Makai", "King Intermediate|Samuel Wilder King", "Waiʻanae Intermediate|Waianae Intermediate", "ʻĪao Intermediate|Iao Intermediate|Iao", "Maui Waena Intermediate|Maui Waena", "Kalama Intermediate|Kalama", "Lokelani Intermediate|Lokelani", "Lahaina Intermediate", "Hilo Intermediate", "Waiākea Intermediate|Waiakea Intermediate", "Kealakehe Intermediate", "Kapaʻa Middle|Kapaa Middle", "Chiefess Kamakahelei Middle|Kamakahelei|Chiefess", "Maryknoll", "Damien", "Hawaiʻi Baptist Academy|HBA", "Sacred Hearts Academy|Sacred Hearts", "Le Jardin|Le Jardin Academy", "Seabury Hall", "Kamehameha Maui", "Kamehameha Hawaiʻi|Kamehameha Hawaii"],
      ["Honouliuli Middle|Honouliuli", "Waimea Canyon Middle|Waimea Canyon", "Molokaʻi Middle|Molokai Middle|Molokai Intermediate", "Konawaena Middle", "Kohala Middle", "Keaʻau Middle|Keaau Middle", "Waikoloa Middle|Waikoloa", "Waimea Middle|Waimea Middle School", "Kahuku Intermediate", "Nānākuli Intermediate|Nanakuli Intermediate", "Olomana Intermediate|Olomana", "Waialua Intermediate", "Waimānalo Elementary and Intermediate|Waimanalo Intermediate", "Honokaʻa Intermediate|Honokaa Intermediate", "Pāhoa Intermediate|Pahoa Intermediate", "Ke Kula Kaiapuni ʻo Ānuenue|Anuenue", "Hālau Kū Māna|Halau Ku Mana", "Hakipuʻu Learning Center|Hakipuu", "Hawaiʻi Preparatory Academy|HPA", "Parker School", "Saint Joseph|St Joseph", "Island School", "Honolulu Waldorf|Waldorf"],
      ["Paʻauilo Elementary and Intermediate|Paauilo", "Kalanianaʻole Elementary and Intermediate|Kalanianaole", "Ke Kula ʻo ʻEhunuikaimalino|Ehunuikaimalino", "Ke Kula ʻo Nāwahīokalaniʻōpuʻu|Nawahi|Nawahiokalaniopuu", "Kanu o ka ʻĀina|Kanu", "Kua o ka Lā|Kua o ka La", "Ke Ana Laʻahana|Ke Ana Laahana", "Laupāhoehoe|Laupahoehoe", "West Hawaiʻi Explorations Academy|WHEA", "Hawaiʻi Academy of Arts and Sciences|HAAS", "Hualalai Academy", "Kahili Adventist", "Lānaʻi High and Elementary|Lanai", "Hāna High and Elementary|Hana", "Kaʻū High and Pāhala Elementary|Kau", "Niʻihau School|Niihau", "King Kekaulike"]
    ]
  },
  {
    q: "Name a college or university in Hawaiʻi (or a school inside one)",
    t: [
      ["University of Hawaiʻi at Mānoa|UH Manoa|UH|University of Hawaii|Manoa"],
      ["BYU–Hawaii|BYU Hawaii|BYUH|Brigham Young University Hawaii", "Hawaiʻi Pacific University|HPU|Hawaii Pacific", "Chaminade|Chaminade University", "Kapiʻolani Community College|KCC|Kapiolani CC", "University of Hawaiʻi at Hilo|UH Hilo"],
      ["Leeward Community College|Leeward CC|LCC|Leeward", "Honolulu Community College|Honolulu CC|HCC", "Windward Community College|Windward CC|WCC|Windward", "University of Hawaiʻi West Oʻahu|UH West Oahu|UHWO|West Oahu", "UH Maui College|Maui College|Maui Community College|MCC", "Kauaʻi Community College|Kauai CC|Kauai Community College", "Hawaiʻi Community College|Hawaii CC|HawCC"],
      ["William S. Richardson School of Law|Richardson|UH Law School", "John A. Burns School of Medicine|JABSOM|Burns School of Medicine", "Shidler College of Business|Shidler", "Travel Industry Management School|TIM School", "Hawaiʻinuiākea School of Hawaiian Knowledge|Hawaiinuiakea", "Ka Haka ʻUla o Keʻelikōlani|Ka Haka Ula", "Daniel K. Inouye College of Pharmacy|College of Pharmacy", "Myron B. Thompson School of Social Work", "Hawaiʻi Tokai International College|Hawaii Tokai|Tokai", "University of the Nations", "Pacific Rim Christian University", "SOEST|School of Ocean and Earth Science"],
      ["Atlantic International University", "Institute of Clinical Acupuncture and Oriental Medicine|ICAOM", "World Medicine Institute", "Argosy University", "Heald College", "Remington College", "Hawaii Institute of Hair Design", "East-West Center", "Lyon Arboretum", "Hawaiʻi Institute of Marine Biology|HIMB|Coconut Island lab", "Kamakakūokalani Center for Hawaiian Studies|Kamakakuokalani", "Mauna Kea Observatories|UH Institute for Astronomy|IfA"]
    ]
  }
];
