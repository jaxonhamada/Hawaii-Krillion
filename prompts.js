// Prompt bank for Mauka.
// Each prompt has five answer tiers, from most common to rarest:
//   [0] Myna 10 · [1] Nēnē 30 · [2] Honu 60 · [3] Koholā 85 · [4] Menehune 100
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
      ["Laulau", "Haupia", "Saimin", "Huli huli chicken|huli huli", "Lomi salmon|lomilomi salmon", "Manapua", "Mac salad|macaroni salad", "Chicken long rice", "Garlic shrimp"],
      ["Pipikaula", "Butter mochi", "Kūlolo", "Squid lūʻau|luau stew", "Li hing mui|crack seed", "Chicken katsu|katsu", "Smoke meat", "Andagi|andagi", "ʻOpihi|limpets", "Kalbi|kalbi ribs", "Spam fried rice", "Teri beef|teriyaki beef", "Shoyu chicken", "Lilikoʻi butter|passion fruit butter", "Hawaiian sweet bread|sweet bread"],
      ["ʻInamona", "Pateles|pasteles|pateles", "Arare|kakimochi", "Furikake chex|furikake mix", "Manjū|manju", "Chi chi dango|mochi", "Pohole", "ʻUlu|breadfruit", "Limu|seaweed", "Tako poke|tako", "Chili pepper water", "Hurricane popcorn", "Cone sushi|inari", "Pūlehu", "Portuguese sausage|portuguese bean soup", "Taro rolls|taro bread", "Guava chiffon|guava cake"]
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
      ["Kuleana", "Hale", "Puka", "Hapa", "Kamaʻāina", "Malihini", "Akamai", "Pūpū", "Pilikia", "Lolo", "Huhū", "Kai", "Moana", "Mele", "Mana", "Kupuna|kūpuna", "Kumu", "Hana hou|hanahou"],
      ["Hoʻoponopono", "Lōkahi", "Kaona", "Holoholo", "Kuʻuipo", "Kīpuka", "Wela", "Hauʻoli", "Manaʻo", "Makua", "Pule", "Hoʻomalimali", "Nani", "Lanakila", "Laulima", "Mālama", "Ea", "Hilahila", "Mākaukau", "ʻAʻole", "ʻAe", "Kaukau", "Paniolo", "Hōʻailona"]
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
      ["Carissa Moore", "Michelle Wie|Michelle Wie West", "Timothy Olyphant", "Jack Johnson", "Ellison Onizuka|Onizuka", "Patsy Mink", "Steve Case", "Tia Carrere", "Kelly Hu", "Auliʻi Cravalho", "Max Holloway", "BJ Penn|B.J. Penn", "Akebono", "Konishiki", "Lauren Graham", "Shane Victorino", "Mazie Hirono", "Brian Schatz", "Tulsi Gabbard", "Keali'i Reichel|Kealii Reichel"],
      ["Nainoa Thompson", "Gabby Pahinui", "Mary Kawena Pukui|Pukui", "Hiram Fong", "Musashimaru", "Kurt Suzuki", "John John Florence", "Kai Lenny", "Kolten Wong", "Benny Agbayani", "Henry Kapono", "Willie K", "Keola Beamer", "Robert Cazimero|Roland Cazimero|Brothers Cazimero", "George Ariyoshi", "Daniel Akaka|Akaka", "Bernice Pauahi Bishop", "Rell Sunn"]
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
      ["Pālolo", "Kapahulu", "Mōʻiliʻili", "McCully", "Salt Lake", "Kaʻaʻawa", "Hauʻula", "Punaluʻu", "Kahuku", "Nānākuli", "Māʻili", "Waialua", "Kuliʻouʻou", "ʻĀina Haina", "Niu Valley", "Moanalua", "Waikele", "Makakilo", "Ko Olina"],
      ["Kunia|Royal Kunia", "Kalaeloa", "Hālawa", "Pālama", "Liliha", "Iwilei", "Kapālama", "Kahaluʻu", "Waiāhole", "Waikāne", "ʻĀhuimanu", "Enchanted Lake", "Mokulēʻia", "Pauoa", "Wilhelmina Rise", "Maunawili", "Lanikai", "Pūpūkea", "Hōʻaeʻae", "Waiau", "Kalama Valley", "Foster Village", "Whitmore Village"]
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
      ["Hawaiʻi 78|Hawaii 78", "My Little Grass Shack|Little Grass Shack", "Lovely Hula Hands", "Sweet Leilani", "Hiʻilawe", "White Sandy Beach|White Sandy Beach of Hawaii", "Kaulana Nā Pua", "Hawaiian Wedding Song|Ke Kali Nei Au", "Hawaiian Lullaby"],
      ["E Ala E", "Kawika", "Waimānalo Blues", "Puamana", "Kuʻu Home O Kahaluʻu", "Honolulu City Lights", "Island Style", "Henehene Kou ʻAka", "Pūpū Hinuhinu", "Beyond the Reef", "Lahainaluna", "Molokaʻi Slide", "Ka Uluwehi O Ke Kai", "Hanalei Moon", "Hōlei"],
      ["Ahi Wela", "Wahine ʻIlikea", "Kaimana Hila", "Waikīkī", "Ulupalakua", "Kaʻa Ahi Kahului", "Hula O Makee", "Hawaiian Soul", "Nā Moku ʻEhā", "Kaleohano", "Pua Lililehua", "Kuʻu Pua I Paoakalani", "Hele On to Kauai", "Sanoe", "Kanaka Waiwai"]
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
  }
];
