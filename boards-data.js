// Lists the leaderboards share with the database. supabase/migrations/20261224000000_leaderboards.sql holds the same ids:
// after changing a list here, run `node test/boards-data.test.js` to see what the SQL is missing.
window.BOARD_DATA = {
  // Crews for island against island.
  islands: [
    ["hawaii", "Hawaiʻi Island"], ["maui", "Maui"], ["lanai", "Lānaʻi"], ["molokai", "Molokaʻi"],
    ["oahu", "Oʻahu"], ["kauai", "Kauaʻi"], ["niihau", "Niʻihau"], ["away", "Away from home"]
  ],
  // Nicknames are built from these words only, so nobody can post a real name or a rude one.
  adjectives: ["Swift", "Sunny", "Salty", "Brave", "Mellow", "Lucky", "Quiet", "Golden", "Windward", "Leeward", "Upcountry", "Starlit", "Steady", "Clever", "Gentle", "Bold", "Misty", "Cruising", "Hungry", "Sandy", "Cheerful", "Barefoot", "Early", "Deep-Sea"],
  animals: ["Honu", "Heʻe", "ʻIwa", "Nēnē", "Pueo", "Koholā", "Naiʻa", "ʻOpihi", "Kōlea", "ʻIʻiwi", "ʻApapane", "Moʻo", "ʻUlua", "Āholehole", "Manini", "Kala", "Uhu", "ʻŌʻō", "Hīnālea", "Pāpaʻi", "Wana", "ʻAlae", "Aeʻo", "ʻAmaʻama"],
  // [id, name, island]. High schools only, open or closed, since people play for where they grad.
  schools: [
    ["aiea", "ʻAiea", "oahu"], ["academy-pacific", "Academy of the Pacific", "oahu"], ["american-renaissance", "American Renaissance Academy", "oahu"],
    ["anuenue", "Ke Kula Kaiapuni ʻo Ānuenue", "oahu"], ["assets", "ASSETS", "oahu"], ["campbell", "Campbell", "oahu"], ["castle", "Castle", "oahu"],
    ["damien", "Damien", "oahu"], ["dreamhouse", "DreamHouse ʻEwa Beach", "oahu"], ["farrington", "Farrington", "oahu"], ["friendship", "Friendship Christian", "oahu"],
    ["hakipuu", "Hakipuʻu", "oahu"], ["halau-ku-mana", "Hālau Kū Māna", "oahu"], ["hanalani", "Hanalani", "oahu"], ["hba", "Hawaiʻi Baptist Academy", "oahu"],
    ["hma", "Hawaiian Mission Academy", "oahu"], ["hsdb", "Hawaiʻi School for the Deaf and the Blind", "oahu"], ["waldorf", "Honolulu Waldorf", "oahu"],
    ["iolani", "ʻIolani", "oahu"], ["ipa", "Island Pacific Academy", "oahu"], ["kahuku", "Kahuku", "oahu"], ["kailua", "Kailua", "oahu"],
    ["kaimuki", "Kaimukī", "oahu"], ["kaimuki-christian", "Kaimukī Christian", "oahu"], ["kaiser", "Kaiser", "oahu"], ["kalaheo", "Kalāheo", "oahu"],
    ["kalani", "Kalani", "oahu"], ["kamaile", "Kamaile Academy", "oahu"], ["kamakau", "Ke Kula ʻo Samuel M. Kamakau", "oahu"], ["ks-kapalama", "Kamehameha Kapālama", "oahu"],
    ["kapolei", "Kapolei", "oahu"], ["kapolei-charter", "Kapolei Charter", "oahu"], ["la-pietra", "La Pietra", "oahu"], ["lanakila", "Lanakila Baptist", "oahu"],
    ["le-jardin", "Le Jardin", "oahu"], ["leilehua", "Leilehua", "oahu"], ["lutheran", "Lutheran High School of Hawaiʻi", "oahu"], ["maryknoll", "Maryknoll", "oahu"],
    ["mckinley", "McKinley", "oahu"], ["mid-pacific", "Mid-Pacific", "oahu"], ["mililani", "Mililani", "oahu"], ["moanalua", "Moanalua", "oahu"],
    ["nanakuli", "Nānākuli", "oahu"], ["olomana", "Olomana", "oahu"], ["pacific-buddhist", "Pacific Buddhist Academy", "oahu"], ["pearl-city", "Pearl City", "oahu"],
    ["punahou", "Punahou", "oahu"], ["radford", "Radford", "oahu"], ["roosevelt", "Roosevelt", "oahu"], ["sacred-hearts", "Sacred Hearts", "oahu"],
    ["st-andrews", "Saint Andrew's Priory", "oahu"], ["st-francis", "Saint Francis", "oahu"], ["st-louis", "Saint Louis", "oahu"], ["uls", "University Laboratory School", "oahu"],
    ["varsity", "Varsity International", "oahu"], ["waialua", "Waialua", "oahu"], ["waianae", "Waiʻanae", "oahu"], ["waipahu", "Waipahu", "oahu"],
    ["christian-liberty", "Christian Liberty Academy", "hawaii"], ["connections", "Connections", "hawaii"], ["ehunuikaimalino", "Ke Kula ʻo ʻEhunuikaimalino", "hawaii"],
    ["haas", "Hawaiʻi Academy of Arts and Sciences", "hawaii"], ["hilo", "Hilo", "hawaii"], ["honokaa", "Honokaʻa", "hawaii"], ["hpa", "Hawaiʻi Preparatory Academy", "hawaii"],
    ["hualalai", "Hualalai Academy", "hawaii"], ["kanu", "Kanu o ka ʻĀina", "hawaii"], ["kau", "Kaʻū", "hawaii"], ["ke-ana-laahana", "Ke Ana Laʻahana", "hawaii"],
    ["keaau", "Keaʻau", "hawaii"], ["kealakehe", "Kealakehe", "hawaii"], ["kohala", "Kohala", "hawaii"], ["konawaena", "Konawaena", "hawaii"],
    ["ks-hawaii", "Kamehameha Hawaiʻi", "hawaii"], ["kua-o-ka-la", "Kua o ka Lā", "hawaii"], ["laupahoehoe", "Laupāhoehoe", "hawaii"], ["makua-lani", "Makua Lani", "hawaii"],
    ["nawahi", "Ke Kula ʻo Nāwahīokalaniʻōpuʻu", "hawaii"], ["pahoa", "Pāhoa", "hawaii"], ["parker", "Parker", "hawaii"], ["st-joseph", "Saint Joseph", "hawaii"],
    ["waiakea", "Waiākea", "hawaii"], ["whea", "West Hawaiʻi Explorations Academy", "hawaii"],
    ["baldwin", "Baldwin", "maui"], ["hana", "Hāna", "maui"], ["kaahumanu-hou", "Kaʻahumanu Hou Christian", "maui"], ["kihei-charter", "Kīhei Charter", "maui"],
    ["king-kekaulike", "King Kekaulike", "maui"], ["ks-maui", "Kamehameha Maui", "maui"], ["kulanihakoi", "Kūlanihākoʻi", "maui"], ["lahainaluna", "Lahainaluna", "maui"],
    ["maui-high", "Maui High", "maui"], ["maui-prep", "Maui Preparatory Academy", "maui"], ["seabury", "Seabury Hall", "maui"], ["st-anthony", "Saint Anthony", "maui"],
    ["lanai-high", "Lānaʻi High", "lanai"], ["molokai-high", "Molokaʻi High", "molokai"],
    ["island-school", "Island School", "kauai"], ["kahili", "Kahili Adventist", "kauai"], ["kanuikapono", "Kanuikapono", "kauai"], ["kapaa", "Kapaʻa", "kauai"],
    ["kauai-high", "Kauaʻi High", "kauai"], ["kawaikini", "Kawaikini", "kauai"], ["kekaha-niihau", "Ke Kula Niʻihau o Kekaha", "kauai"], ["kula-aupuni", "Kula Aupuni Niʻihau a Kahelelani Aloha", "kauai"],
    ["waimea", "Waimea", "kauai"], ["niihau-school", "Niʻihau School", "niihau"],
    ["hta", "Hawaiʻi Technology Academy", "state"], ["thompson", "Myron B. Thompson Academy", "state"], ["youth-challenge", "Hawaiʻi Youth Challenge Academy", "state"]
  ]
};
