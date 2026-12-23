// One-line facts for the reveal card, checked against the source named with each one.
//   q:   the prompts a group applies to (any part of the prompt text), so the same word
//        can mean different things: Kāne is a god on one prompt and a man on another.
//   src: where the group's facts were checked. A fact can name its own: [text, source].
//   f:   answer (its display name in prompts.js) to fact.
// When an answer has no fact yet, the card shows a fact about another answer to the same prompt.
window.REVEAL_FACTS = [
  { q: ["color in Hawaiian"], src: "dictionary", f: {
    "ʻUlaʻula": "The everyday Hawaiian word for red. It also names a red native snapper.",
    "Melemele": "Means yellow. It is also the name of a star.",
    "ʻEleʻele": "Means black or dark.",
    "Keʻokeʻo": "Means white. The same word can also mean proud.",
    "ʻŌmaʻomaʻo": "Means green, like plants.",
    "Uliuli": "Covers dark blues and greens, like deep sea and thick forest.",
    "Poni": "Means purple. The same word means to anoint or crown.",
    "ʻĀkala": "Means pink, and is also the name of the native raspberry.",
    "Hinahina": "Means gray, and names silvery plants like the silversword.",
    "ʻŌlenalena": "A yellow named for ʻōlena, the turmeric plant used as dye.",
    "ʻŌhelohelo": "A rosy pink, the color of ʻōhelo berries.",
    "Pōpolohua": "A purplish blue, like the sea or a bruise.",
    "ʻĀhinahina": "Means gray, and is the Hawaiian name of the silversword.",
    "Lehu": "Means ashes, so ash gray. It is also the number 400,000.",
    "ʻAlaea": "The red earth used to color salt, dye cloth and make medicine.",
    "Hiwa": "A pure black, the color wanted for pigs offered to the gods.",
    "Pua niu": "Ivory, the color of the coconut flower.",
    "Moano": "A pale red, named for the moano, a goatfish."
  } },
  { q: ["body part in Hawaiian"], src: "dictionary", f: {
    "ʻŌkole": "Means bottom. Lemu is the more polite word.",
    "ʻŌpū": "Means belly or stomach.",
    "Lima": "Means hand or arm. It is also the number five.",
    "Wāwae": "Means foot or leg.",
    "Maka": "Means eye or face. It can also mean a beloved person.",
    "Ihu": "Means nose. It also names the bow of a canoe.",
    "Puʻuwai": "Means heart.",
    "Poʻo": "Means head.",
    "Waha": "Means mouth.",
    "Niho": "Means tooth. Niho manō, shark teeth, is a classic kapa pattern.",
    "Pepeiao": "Means ear.",
    "Kua": "Means back.",
    "Umauma": "Means chest.",
    "Papālina": "Means cheek.",
    "Alelo": "Means tongue.",
    "Iwi": "Means bone. It can also mean a shell.",
    "Piko": "Means navel. It is also the summit of a mountain.",
    "Lae": "Means forehead. A point of land is a lae too.",
    "Lolo": "Means brain.",
    "ʻIli": "Means skin.",
    "Pūlima": "Means wrist.",
    "ʻAuwae": "Means chin.",
    "Kuʻemaka": "Means eyebrow.",
    "Akemāmā": "Means lung. Word for word, it is light liver.",
    "Puka ihu": "Means nostril. Word for word, nose opening.",
    "Kapuaʻi": "The sole of the foot, and also a footprint."
  } },
  { q: ["family word in Hawaiian"], src: "dictionary", f: {
    "ʻOhana": ["The word comes from ʻohā, the shoots that grow from a taro corm.", "wiki:Taro"],
    "Kupuna": "Means grandparent or ancestor. It also means a source or starting point.",
    "Keiki": "Means child.",
    "Makua": "Means parent, or anyone of your parents' generation.",
    "Kāne": "Means man or husband. Kāne is also one of the four great gods.",
    "Wahine": "Means woman or wife.",
    "Hānai": "A child raised by another family, or the act of raising one.",
    "Moʻopuna": "Means grandchild.",
    "Pilikana": "Means a relative. It builds on pili, to cling.",
    "Māhoe": "Means twins.",
    "Pōkiʻi": "A younger brother, sister or cousin, often said with affection.",
    "Punahele": "The favorite. Such children could be carried on a grandparent's shoulders.",
    "Kaikoʻeke": "A brother- or sister-in-law of the same sex as the speaker.",
    "Hūnōna": "Means son- or daughter-in-law.",
    "Pili koko": "A blood relative. Koko means blood.",
    "Lawe hānai": "Means to adopt a child."
  } },
  { q: ["traditional Hawaiian land system"], src: "dictionary", f: {
    "Ahupuaʻa": "Named for the ahu, a stone heap holding a pig (puaʻa) that marked the boundary.",
    "Mauka": "Means toward the mountains. Locals still give directions with it.",
    "Makai": "Means toward the sea, the opposite of mauka.",
    "Loʻi": "An irrigated terrace, especially for growing kalo.",
    "Moku": "A district. The same word means island, and ship.",
    "Heiau": "A Hawaiian place of worship, from simple terraces to great stone platforms.",
    "Kuleana": "Means both a right and a responsibility.",
    "ʻAuwai": "The ditch that carries stream water to the loʻi.",
    "Konohiki": "The headman who ran an ahupuaʻa for the chief.",
    "Kula": "Open, dry land, as opposed to wet kalo land.",
    "Wao kele": "The rain belt, high in the upland forest.",
    "Wao akua": "The far uplands, believed to be home only to spirits.",
    "Wao kanaka": "The inland region where people could live, below the wao akua.",
    "Muliwai": "A river mouth, or the pool behind its sandbar.",
    "Luna wai": "The person in charge of sharing out the water.",
    "Hoaʻāina": "A tenant who lived on and cared for the land.",
    "Koʻolau": "The windward side of the islands.",
    "Kona": "The leeward side of the islands.",
    "Kālaimoku": "A chief's top adviser. Word for word, one who manages the island.",
    "Kauhale": "A family's group of houses, with separate ones for eating and sleeping."
  } },
  { q: ["Hawaiian word people use every day"], src: "dictionary", f: {
    "Aloha": "Love, affection, compassion, hello and goodbye, all in one word.",
    "Mahalo": "Means thanks. It also means admiration and respect.",
    "ʻOhana": ["The word comes from ʻohā, the shoots that grow from a taro corm.", "wiki:Taro"],
    "Hula": ["Banned from public performance in 1830, then revived under King Kalākaua.", "wiki:Hula"],
    "Lūʻau": ["The party is named for a dish served at it, made with young taro leaves.", "wiki:Lūʻau"],
    "ʻUkulele": ["Roughly means jumping flea, perhaps for the player's quick fingers.", "wiki:Ukulele"],
    "Wikiwiki": "Means fast. Say wiki once for quick, twice for very quick.",
    "Keiki": "Means child.",
    "Pau": "Means finished.",
    "Pono": "Means right, good and in balance.",
    "Kapu": "Means forbidden or sacred.",
    "Puka": "Means hole. It also means to come out or appear.",
    "Hapa": "Means part or half, and a person of mixed ancestry.",
    "Kuleana": "Means both a right and a responsibility.",
    "Lomilomi": "Means to rub, press or knead, which is how the massage works.",
    "Pīkake": "The Hawaiian word for both the peacock and the jasmine used in lei.",
    "Hana hou": "Means do it again. It is how a Hawaiʻi crowd calls for an encore.",
    "Menehune": "The legendary small people who built fishponds and temples at night.",
    "Pāhoehoe": "Smooth lava. The rough kind is ʻaʻā.",
    "ʻAʻā": "Rough, stony lava. The smooth kind is pāhoehoe.",
    "Kai": "Means sea or sea water. Fresh water is wai.",
    "Wai": "Means fresh water. Sea water is kai.",
    "Honi": "Means kiss. It also means to smell, from the greeting nose to nose.",
    "Hala kahiki": "Pineapple. Word for word, it is foreign hala, or pandanus.",
    "Pumehana": "Means warm, for both weather and affection.",
    "Hele": "Means go or come. Hele mai is come here.",
    "Lani": "Means sky or heaven, and also a high chief.",
    "Nalu": "Means wave. It also means to ponder something.",
    "Holokū": "A long dress with a yoke and usually a train, from missionary-era gowns.",
    "Koholā": "Means humpback whale.",
    "Limu": "Means seaweed.",
    "Lōʻihi": "Means long. It is also the name of an undersea volcano off Hawaiʻi Island.",
    "Heluhelu": "Means to read."
  } },
  { q: ["greeting, saying or phrase"], src: "dictionary", f: {
    "Aloha": "Love, affection, compassion, hello and goodbye, all in one word.",
    "Mahalo": "Means thanks. It also means admiration and respect.",
    "Mele Kalikimaka": "Merry Christmas, reshaped to fit Hawaiian sounds.",
    "Aloha ʻāina": "Means love of the land, and love of country.",
    "A hui hou": "Means until we meet again.",
    "Hana hou": "Means do it again. It is how a Hawaiʻi crowd calls for an encore.",
    "Ua mau ke ea o ka ʻāina i ka pono": ["The state motto. It dates to 1843.", "wiki:List_of_Hawaii_state_symbols"],
    "Aloha ʻoe": ["Means farewell to thee, as in Liliʻuokalani's song.", "wiki:Aloha_ʻOe"],
    "Shaka": ["Became the official state gesture in 2024.", "wiki:List_of_Hawaii_state_symbols"],
    "Da kine": ["Probably from “that kind.” It can stand in for anything at all.", "wiki:Da_kine"]
  } },
  { q: ["weather word or named wind or rain"], src: "dictionary", f: {
    "Trade winds": ["They blow mostly from the northeast. Trade is an old word for path.", "wiki:Trade_winds"],
    "Vog": ["Volcanic plus smog. It forms when volcanic gas meets sunlight, oxygen and moisture.", "wiki:Vog"],
    "Kona winds": "Kona means leeward, the side these winds blow from.",
    "Ua": "Means rain.",
    "Makani": "Means wind.",
    "Kanilehua": "The misty rain of Hilo. Word for word, rain that lehua flowers drink.",
    "Kīpuʻupuʻu": "The cold wind and rain of Waimea on Hawaiʻi Island.",
    "Tuahine": "The gentle, famous rain of Mānoa valley.",
    "Kūkalahale": "The rain of Honolulu.",
    "Moaʻe": "A Hawaiian name for the trade wind.",
    "Malanai": "A gentle breeze, linked with Kailua on Oʻahu.",
    "Kauaʻula": "A strong wind that comes down on Lahaina.",
    "Kēhau": "A gentle land breeze. The word also means dew.",
    "Kai eʻe": "Means tidal wave, or tsunami.",
    "Hoʻoilo": "The Hawaiian rainy season, winter.",
    "Uakoko": "A low-lying rainbow, or a rain so heavy it turns streams red-brown.",
    "Puahiohio": "Means whirlwind.",
    "ʻŌpua": "Puffy, banked-up clouds, often read as signs."
  } },
  { q: ["tool, weapon or object from old Hawaiʻi"], src: "dictionary", f: {
    "Surfboard": ["The longest boards, called olo, were made of light wiliwili wood.", "wiki:Acacia_koa"],
    "Canoe": ["Canoe hulls were carved from single koa logs. Few trees that big are left.", "wiki:Acacia_koa"],
    "Kapa": "Bark cloth, beaten mostly from wauke, the paper mulberry.",
    "Mahiole": "The feathered helmet worn by chiefs.",
    "Kāhili": "A tall feather standard that signaled royalty.",
    "Pololū": "A long spear.",
    "ʻŌʻō": "The digging stick, a farmer's main tool.",
    "Hoana": "A whetstone, used to grind and sharpen adzes.",
    "Olonā": "A native shrub whose strong bark fiber made fishing nets and cord.",
    "Hue wai": "A gourd water bottle.",
    "Mānai": "The needle used to string lei.",
    "Pūloʻuloʻu": "A kapa-covered ball on a stick, set before a chief as a sign of kapu.",
    "Kaʻane": "A strangling cord.",
    "Newa": "A war club."
  } },
  { q: ["traditional Hawaiian sport or game"], src: "dictionary", f: {
    "Surfing": ["Heʻe nalu in Hawaiian. It has been an official state sport since 1998.", "wiki:List_of_Hawaii_state_symbols"],
    "Canoe racing": ["Heihei waʻa, an official state symbol since 1986.", "wiki:List_of_Hawaii_state_symbols"],
    "Kōnane": "A board game played with black and white stones, a bit like checkers.",
    "Hōlua": "Riding a sled down a grassy slope.",
    "ʻUlu maika": "A bowling game played with a round stone.",
    "Lua": "Hand-to-hand fighting that included breaking bones.",
    "Hākōkō": "Means wrestling.",
    "Mokomoko": "Hand-to-hand fighting, such as boxing.",
    "Kūkini": "A trained runner who raced and carried messages.",
    "Lele kawa": "Leaping feet first from a cliff into the water, without a splash.",
    "Pūhenehene": "A guessing game in which a stone is hidden on a player.",
    "Loulou": "Hooking fingers with a rival and pulling.",
    "Palaʻie": "A game of catching a ball on a loop at the end of a flexible stick.",
    "Kimo": "A game like jacks, played with stones."
  } },
  { q: ["instrument or hula implement"], src: "dictionary", f: {
    "ʻUkulele": ["It grew from small instruments that Portuguese immigrants brought in 1879.", "wiki:Ukulele"],
    "Ipu": "A gourd, played as a drum.",
    "Pahu": ["A drum. It became an official state instrument in 2015.", "wiki:List_of_Hawaii_state_symbols"],
    "Pū": "A conch shell trumpet.",
    "ʻUlīʻulī": "A gourd rattle filled with seeds, often topped with feathers.",
    "Pūʻili": "Split bamboo rattles that rustle as dancers tap them.",
    "Kālaʻau": "Two sticks struck together.",
    "ʻIliʻili": "Smooth water-worn pebbles, clicked like castanets.",
    "Ipu heke": "A drum made of two gourds, with the smaller one on top.",
    "ʻOhe hano ihu": "A bamboo flute played with the nose.",
    "ʻŪkēkē": "A stringed instrument played with the mouth as its sound box.",
    "Pūniu": "A small drum made from a coconut shell, tied to the knee.",
    "Papa hehi": "A treadle board, worked with the foot while dancing."
  } },
  { q: ["hula hālau"], src: "dictionary", f: {
    "Hula": ["Banned from public performance in 1830, then revived under King Kalākaua.", "wiki:Hula"],
    "Kumu": "Means teacher. It also means the base of a tree, or a source.",
    "Hālau": "A long house for canoes or hula lessons, and now the hula school itself.",
    "Kahiko": ["The ancient style, danced to chant and traditional instruments.", "wiki:Hula"],
    "ʻAuana": ["The modern style, danced to song with guitar and ʻukulele.", "wiki:Hula"],
    "Mele": "Means song or chant.",
    "Oli": "A chant that is not danced to, often held on one long breath.",
    "Kāholo": "A side-to-side traveling step.",
    "Hela": "A step in which one foot points out to the front and side.",
    "ʻAmi": "A step in which the hips circle.",
    "ʻUwehe": "A step in which both knees push open.",
    "Haumāna": "Means student.",
    "Kāhea": "Means to call. The dancer calls out the next verse.",
    "Hoʻopaʻa": "The chanter who keeps the beat on a drum.",
    "ʻŌlapa": "The dancer, as opposed to the hoʻopaʻa who chants.",
    "Kaona": "The hidden meaning inside a poem or song.",
    "Hoʻi": "The dance that takes dancers off the stage.",
    "Kaʻi": "The dance that brings dancers onto the stage.",
    "Kuahu": "An altar, as for Laka in the hālau.",
    "ʻŪniki": "Graduation, for hula and other arts."
  } },
  { q: ["god, goddess or legendary figure"], src: "dictionary", f: {
    "Pele": ["Goddess of volcanoes. Her home is Halemaʻumaʻu, at the summit of Kīlauea.", "wiki:Pele_(deity)"],
    "Māui": ["He lassoed the sun from Haleakalā to make summer days longer.", "wiki:Māui_(Hawaiian_mythology)"],
    "Kāne": "A leading god of creation, sunlight and fresh water.",
    "Papa": "With Wākea, an ancestor of the Hawaiian people.",
    "Laka": "Goddess of hula.",
    "Poliʻahu": "The snow goddess of Mauna Kea.",
    "Kamapuaʻa": "The pig god, who could change his shape.",
    "Hina": ["Her legendary home is the cave behind Rainbow Falls in Hilo.", "wiki:Rainbow_Falls_(Hawaii)"],
    "Menehune": "The legendary small people who built fishponds and temples at night.",
    "Kūʻula": "The god of fishermen."
  } },
  { q: ["Polynesian voyaging"], src: "wiki:Hōkūleʻa", f: {
    "Hōkūleʻa": "Named for Arcturus, the star that passes right over Hawaiʻi.",
    "Canoe": ["Waʻa in Hawaiian, traditionally carved from koa.", "wiki:Acacia_koa"],
    "Mau Piailug": "He guided Hōkūleʻa to Tahiti in 1976 without instruments.",
    "Nainoa Thompson": "In 1980 he guided Hōkūleʻa to Tahiti without instruments.",
    "Tahiti": "Hōkūleʻa reached it on June 4, 1976, about a month after leaving Maui.",
    "Hikianalia": "She sailed with Hōkūleʻa on the voyage around the world.",
    "Mālama Honua": "The voyage around the world, 2014 to 2017, about 47,000 nautical miles.",
    "Arcturus": "Its Hawaiian name is Hōkūleʻa, star of gladness.",
    "Eddie Aikau": ["In 1978 he paddled off to get help for a capsized Hōkūleʻa. He was never found.", "wiki:Eddie_Aikau"]
  } },
  { q: ["brought to Hawaiʻi by canoe"], src: "dictionary", f: {
    "Kalo": ["In tradition, the first kalo grew where the elder brother of Hāloa was buried.", "wiki:Taro"],
    "Niu": ["A coconut is a drupe, like a peach, not a true nut.", "wiki:Coconut"],
    "ʻUlu": "Means breadfruit.",
    "Kī": "The ti plant. Its leaves wrap food and make lei and skirts.",
    "ʻUala": "Means sweet potato.",
    "Maiʻa": "Means banana.",
    "Kō": "Means sugar cane. It came by canoe long before the plantations.",
    "Kukui": ["The state tree since 1959. Its oily nuts were burned for light.", "wiki:List_of_Hawaii_state_symbols"],
    "ʻAwa": "Known elsewhere as kava. Its root makes a calming ceremonial drink.",
    "Wauke": "The paper mulberry, whose bark is beaten into kapa.",
    "Uhi": "Means yam.",
    "ʻŌlena": "Means turmeric, used for dye and medicine.",
    "ʻŌhiʻa ʻai": "Means mountain apple."
  } },
  { q: ["bird found in Hawaiʻi"], src: "dictionary", f: {
    "Nēnē": ["The state bird. Only about 30 were left in 1952.", "wiki:Nene_(bird)"],
    "Pueo": "The Hawaiian short-eared owl, often regarded as a kindly ʻaumakua.",
    "ʻIʻiwi": "A scarlet honeycreeper whose feathers were prized for featherwork.",
    "ʻApapane": "A native honeycreeper with a crimson body and black wings.",
    "ʻAlalā": "The Hawaiian crow.",
    "ʻIo": "The Hawaiian hawk, a symbol of royalty.",
    "ʻIwa": "The great frigatebird. Its name also means thief.",
    "Kōlea": "The Pacific golden plover, which winters in Hawaiʻi.",
    "ʻElepaio": "A small flycatcher. Canoe makers watched it peck a trunk for signs of insects.",
    "ʻAlae ʻula": "The Hawaiian gallinule, or mudhen."
  } },
  { q: ["kind of lei"], src: "dictionary", f: {
    "Plumeria": ["Not native. It came from the tropical Americas and arrived in the 1800s.", "wiki:Plumeria"],
    "Pīkake": "Jasmine. The word also means peacock.",
    "ʻIlima": ["The lei of Oʻahu, in the island's yellow or gold.", "wiki:Lei_(garland)"],
    "Pūpū Niʻihau": ["The lei of Niʻihau is made of tiny white shells, not flowers.", "wiki:Lei_(garland)"],
    "Mokihana": "The lei of Kauaʻi, made of small, anise-scented fruits.",
    "Maile": ["A favorite of hula dancers, along with fern and ti leaf.", "wiki:Lei_(garland)"],
    "Haku": "Means to braid. It also means to compose a song.",
    "Lehua": "The blossom of the ʻōhiʻa tree."
  } },
  { q: ["beach on Oʻahu", "neighborhood on Oʻahu", "surf spot"], src: "wiki:Waikiki", f: {
    "Waikīkī": "The name means spouting fresh water. Springs once fed wetlands here.",
    "Lanikai": ["The older Hawaiian name is Kaʻōhao, the tying.", "honolulumagazine"],
    "Sunset Beach": ["The older Hawaiian name is Paumalū, taken secretly.", "honolulumagazine"],
    "Kailua": ["The name means two seas.", "to-hawaii"],
    "Waimea Bay": ["The Eddie needs 20-foot ocean swells here. It has run only about a dozen times since 1984.", "wiki:Waimea_Bay,_Hawaii"],
    "Pipeline": ["Named in 1961 after a pipeline being built along the highway nearby.", "wiki:Banzai_Pipeline"],
    "Honolulu": ["The name means sheltered harbor.", "wiki:Honolulu"],
    "Mānoa": ["The name means vast or wide.", "hawaiimagazine"],
    "Kaimukī": ["The name means the ti oven.", "hawaiimagazine"],
    "Mākaha": ["The name means fierce.", "hawaiimagazine"],
    "Waimānalo": ["The name means potable water.", "hawaiimagazine"]
  } },
  { q: ["fish you'd find"], src: "dictionary", f: {
    "ʻAhi": "Tuna, especially yellowfin.",
    "Mahimahi": ["The name means very strong. It is one of the fastest-growing fish.", "wiki:Mahi-mahi"],
    "Humuhumunukunukuāpuaʻa": ["The name means triggerfish with a snout like a pig.", "wiki:Reef_triggerfish"],
    "Ono": "The fish is called wahoo elsewhere. Ono also means delicious."
  } },
  { q: ["sold at 7-Eleven"], src: "hawaiimagazine-7eleven", f: {
    "Spam musubi": "7-Eleven Hawaiʻi has sold it since 1994. It is a top seller."
  } },
  { q: ["local Hawaiʻi food", "sold at 7-Eleven", "crack seed", "plate lunch"], src: "wiki:Poke_(dish)", f: {
    "Poke": "The word means to slice or cut crosswise into pieces.",
    "Spam musubi": ["Its inventor is disputed. Honolulu and Kauaʻi each have a claim.", "wiki:Spam_musubi"],
    "Loco moco": ["Reportedly created at the Lincoln Grill in Hilo in 1949.", "wiki:Loco_moco"],
    "Malasada": ["Portuguese workers brought it. Fat Tuesday is Malasada Day here.", "wiki:Malasada"],
    "Shave ice": ["It comes from Japanese kakigōri, first sold here to plantation workers.", "wiki:Hawaiian_shave_ice"],
    "Plate lunch": ["It likely grew out of the Japanese bento that plantation workers carried.", "wiki:Plate_lunch"],
    "Rice": ["Plate lunches likely grew out of the Japanese bento on the plantations.", "wiki:Plate_lunch"],
    "Mac salad": ["A standard plate is one or two scoops of rice, mac salad and an entrée.", "wiki:Plate_lunch"],
    "Poi": ["Called one-, two- or three-finger, by how many it takes to scoop it.", "wiki:Taro"],
    "Li hing mui": ["Means traveling plum in Cantonese.", "wiki:Li_hing_mui"],
    "Arare": ["Named for snow pellets. Many here call it kakimochi or mochi crunch.", "wiki:Arare_(food)"],
    "Slurpee": ["The Slurpee launched in 1965.", "hawaiimagazine-7eleven"]
  } },
  { q: ["aliʻi (ruler"], src: "wiki:Kamehameha_I", f: {
    "Kamehameha I": "He united the islands in 1810, when Kauaʻi joined by agreement.",
    "Liliʻuokalani": ["The kingdom's only queen regnant, and the composer of Aloha ʻOe.", "wiki:Liliʻuokalani"],
    "Kalākaua": ["In 1881 he became the first monarch to travel around the world.", "wiki:Kalākaua"]
  } },
  { q: ["volcano or crater"], src: "wiki:Kīlauea", f: {
    "Kīlauea": "The name means spewing or much spreading, for its frequent lava.",
    "Mauna Loa": ["The name means long mountain. It is Earth's largest active volcano.", "wiki:Mauna_Loa"],
    "Mauna Kea": ["Measured from the sea floor, it rises more than 30,000 feet.", "wiki:Mauna_Kea"],
    "Haleakalā": ["The name means house of the sun. It makes up over 75% of Maui.", "wiki:Haleakalā"],
    "Diamond Head": ["Named for crystals that British sailors took for diamonds.", "wiki:Diamond_Head,_Hawaii"]
  } },
  { q: ["famous person", "Hawaiʻi politician"], src: "wiki:Early_life_and_career_of_Barack_Obama", f: {
    "Barack Obama": "Born in Honolulu, he graduated from Punahou School in 1979.",
    "Daniel Inouye": ["The first Japanese American in Congress. He lost an arm in combat in 1945.", "wiki:Daniel_Inouye"],
    "Jason Momoa": ["Born in Honolulu. His first acting role was on Baywatch Hawaii.", "wiki:Jason_Momoa"]
  } },
  { q: ["famous person", "musician or band", "surfer from"], src: "wiki:Duke_Kahanamoku", f: {
    "Duke Kahanamoku": "Duke was his given name, not a title. He won five Olympic swimming medals.",
    "Bruno Mars": ["Born Peter Gene Hernandez, he performed as a tiny Elvis at age four.", "wiki:Bruno_Mars"],
    "Israel Kamakawiwoʻole": ["He recorded Over the Rainbow in one take in 1988.", "wiki:Israel_Kamakawiwoʻole"],
    "Eddie Aikau": ["As a lifeguard at Waimea Bay he saved more than 500 people.", "wiki:Eddie_Aikau"]
  } },
  { q: ["town on Hawaiʻi Island"], src: "wiki:Hilo,_Hawaii", f: {
    "Hilo": "It rains on about 272 days a year here. The name may mean to twist.",
    "Kona": ["The name means leeward, the dry side of an island.", "wiki:Kona_District,_Hawaii"]
  } },
  { q: ["town on Maui"], src: "wiki:Lahaina,_Hawaii", f: {
    "Lahaina": "The name is often read as cruel sun. The capital moved from here in 1845.",
    "Kīhei": ["The name means cape or cloak.", "wiki:Kihei,_Hawaii"]
  } },
  { q: ["place on Kauaʻi"], src: "wiki:Waimea_Canyon_State_Park", f: {
    "Waimea Canyon": "Waimea means reddish water, for the canyon's red soil.",
    "Nā Pali Coast": ["Nā pali means the cliffs. They rise up to 4,000 feet from the sea.", "wiki:Nā_Pali_Coast_State_Park"],
    "Poʻipū": ["The name means overcast, or crashing like waves.", "hawaiimagazine"]
  } },
  { q: ["flower or plant", "tree that grows"], src: "wiki:Plumeria", f: {
    "Plumeria": "Not native. It came from the tropical Americas and arrived in the 1800s.",
    "Hibiscus": ["The state flower is the native yellow one, maʻo hau hele, which is endangered.", "wiki:Hibiscus_brackenridgei"],
    "Koa": ["Koa also means brave, or a warrior. The tree grows wild only in Hawaiʻi.", "wiki:Acacia_koa"],
    "Palm": ["Hawaiʻi has 19 species of loulu, or fan palm, found nowhere else.", "wiki:Loulu"],
    "Kukui": ["The state tree since 1959.", "wiki:List_of_Hawaii_state_symbols"]
  } },
  { q: ["sea animal"], src: "wiki:Green_sea_turtle", f: {
    "Honu": "Green turtles are named for their greenish fat, not their shells.",
    "Humpback whale": ["Males sing long, complex songs in the winter breeding season.", "wiki:Humpback_whale"]
  } },
  { q: ["song about Hawaiʻi"], src: "wiki:Aloha_ʻOe", f: {
    "Aloha ʻOe": "Liliʻuokalani wrote it around 1878, after seeing a farewell embrace.",
    "Over the Rainbow": ["Israel Kamakawiwoʻole recorded it in one take in 1988.", "wiki:Israel_Kamakawiwoʻole"],
    "Hawaiʻi Ponoʻī": ["King Kalākaua wrote the words in 1874. It is now the state song.", "wiki:Kalākaua"]
  } },
  { q: ["see at a lūʻau"], src: "wiki:Lūʻau", f: {
    "Hula": ["Banned from public performance in 1830, then revived under King Kalākaua.", "wiki:Hula"],
    "Lei": ["Lei Day, May 1, was the idea of a poet, Don Blanding, in 1927.", "wiki:Lei_(garland)"],
    "Kālua pig": ["Kālua means to bake in the ground oven, the imu.", "dictionary"],
    "Poi": ["Called one-, two- or three-finger, by how many it takes to scoop it.", "wiki:Taro"],
    "Squid lūʻau": "The feast is named for this kind of dish, young taro leaves in coconut milk."
  } },
  { q: ["hike in Hawaiʻi", "landmark on Oʻahu"], src: "wiki:Diamond_Head,_Hawaii", f: {
    "Diamond Head": "Its Hawaiian name, Lēʻahi, likely compares the ridge to a tuna's fin.",
    "Pearl Harbor": ["One Hawaiian name is Wai Momi, waters of pearl.", "wiki:Pearl_Harbor"],
    "ʻIolani Palace": ["In 1886 it had the kingdom's first electric lights.", "wiki:Kalākaua"],
    "Kalalau": ["The trail runs 11 miles and is the only way in by land.", "wiki:Nā_Pali_Coast_State_Park"]
  } },
  { q: ["state symbol"], src: "wiki:List_of_Hawaii_state_symbols", f: {
    "Humuhumunukunukuāpuaʻa": ["It lost the title in 1990 when the law expired, and got it back in 2006.", "wiki:Reef_triggerfish"],
    "Nēnē": ["Thought to descend from Canada geese that flew here about 500,000 years ago.", "wiki:Nene_(bird)"],
    "Yellow hibiscus": "The state flower since 1988. Its Hawaiian name is maʻo hau hele.",
    "Humpback whale": "The state marine mammal since 1979.",
    "Hawaiʻi Ponoʻī": "It was the kingdom's anthem in 1876, long before it was the state song.",
    "Kukui": "The state tree since 1959.",
    "Shaka": "Became the official state gesture in 2024."
  } },
  { q: ["fruit grown", "crop or industry"], src: "wiki:Pineapple", f: {
    "Pineapple": "Native to South America. Its Hawaiian name, hala kahiki, means foreign hala.",
    "Coconut": ["Botanically it is a drupe, like a peach, not a true nut.", "wiki:Coconut"],
    "Sugar": ["The first plantation opened at Kōloa, Kauaʻi, in 1835. The last sugar shipped in 2016.", "wiki:Sugar_plantations_in_Hawaii"],
    "Coffee": ["It reached Kona in 1828, as cuttings carried by a missionary.", "wiki:Kona_coffee"]
  } },
  { q: ["valley in Hawaiʻi"], src: "wiki:Waipiʻo_Valley", f: {
    "Waipiʻo": "The name means curved water. Many early chiefs lived here.",
    "ʻĪao": ["Kamehameha won a battle here in 1790. ʻĪao means cloud supreme.", "wiki:Iao_Valley"],
    "Mānoa": ["The name means vast or wide.", "hawaiimagazine"]
  } },
  { q: ["national or state park"], src: "wiki:Hawaii_Volcanoes_National_Park", f: {
    "Hawaiʻi Volcanoes": "Founded in 1916. It holds both Kīlauea and Mauna Loa.",
    "Haleakalā": ["The name means house of the sun, where Māui lassoed it.", "wiki:Haleakalā"]
  } },
  { q: ["waterfall in"], src: "wiki:Akaka_Falls_State_Park", f: {
    "ʻAkaka Falls": "A native goby climbs the wet rock here with a suction disk on its belly.",
    "Rainbow Falls": ["Its Hawaiian name, Waiānuenue, means rainbow water.", "wiki:Rainbow_Falls_(Hawaii)"]
  } },
  { q: ["Pidgin word or phrase"], src: "wiki:Hawaiian_Pidgin", f: {
    "Da kine": ["Probably from “that kind.” It can stand in for anything at all.", "wiki:Da_kine"]
  } },
  { q: ["holiday, festival"], src: "wiki:Aloha_Festivals", f: {
    "Aloha Festivals": "They began in 1946 as Aloha Week.",
    "Merrie Monarch": ["Named for King Kalākaua, who helped bring hula back.", "wiki:Merrie_Monarch_Festival"],
    "Lei Day": ["May 1. A poet, Don Blanding, came up with it in 1927.", "wiki:Lei_(garland)"]
  } },
  { q: ["ethnic group"], src: "wiki:Japanese_in_Hawaii", f: {
    "Native Hawaiian": ["Polynesian voyagers settled Hawaiʻi at least 800 years ago.", "wiki:Native_Hawaiians"],
    "Japanese": "The first group arrived in 1868. By 1920 they were 43% of the population."
  } },
  { q: ["sporting event"], src: "wiki:Ironman_World_Championship", f: {
    "Ironman": "First held on Oʻahu in 1978, by joining three existing races.",
    "Pipe Masters": ["Jeff Hakman won the first one, in 1971.", "wiki:Pipe_Masters"]
  } },
  { q: ["pro athlete"], src: "wiki:Marcus_Mariota", f: {
    "Marcus Mariota": "In 2014 he became the first Hawaiʻi-born Heisman Trophy winner.",
    "Tua Tagovailoa": ["From ʻEwa Beach. He won a national title with an overtime touchdown pass.", "wiki:Tua_Tagovailoa"]
  } },
  { q: ["University of Hawaiʻi sports"], src: "wiki:Hawaii_Rainbow_Warriors_and_Rainbow_Wahine", f: {
    "Rainbow Warriors": "The name goes back to a rainbow over the stadium in a 1923 upset win.",
    "Rainbow Wahine": "The volleyball team won NCAA titles in 1982, 1983 and 1987."
  } },
  { q: ["high school in", "middle or intermediate school"], src: "wiki:Kamehameha_Schools", f: {
    "Punahou": ["Founded in 1841.", "wiki:Punahou_School"],
    "Kamehameha": "Founded in 1887 through the will of Princess Bernice Pauahi Bishop.",
    "ʻIolani": ["The name means heavenly hawk. Sun Yat-sen was a student.", "wiki:ʻIolani_School"]
  } },
  { q: ["restaurant or food spot"], src: "wiki:Zippy's", f: {
    "Zippy's": "Open since 1966. It says it sells over 110 tons of chili a month.",
    "L&L": ["The first mainland L&L opened in California in 1999.", "wiki:L&L_Hawaiian_Barbecue"],
    "Leonard's": ["Leonard's opened in 1952.", "wiki:Malasada"]
  } },
  { q: ["shave ice flavor"], src: "wiki:Li_hing_mui", f: {
    "Snow cap": ["Sweetened condensed milk poured on top of the ice.", "wiki:Hawaiian_shave_ice"],
    "Li hing mui": "Means traveling plum in Cantonese."
  } },
  { q: ["brand or product"], src: "wiki:Kona_coffee", f: {
    "Kona coffee": "The first cuttings reached Kona in 1828, from Brazil."
  } },
  { q: ["movie or TV show"], src: "wiki:Hawaii_Five-O_(1968_TV_series)", f: {
    "Hawaii Five-0": "The title comes from Hawaiʻi being the 50th state.",
    "Lilo & Stitch": ["Set on Kauaʻi, with a children's choir from Kamehameha Schools.", "wiki:Lilo_&_Stitch"]
  } },
  { q: ["road, street or highway"], src: "wiki:Kalākaua_Avenue", f: {
    "H-1": ["It is 27 miles long, and named for Lunalilo and Liliʻuokalani.", "wiki:Interstate_H-1"],
    "Kalākaua Avenue": "It was called Waikiki Road until 1905."
  } },
  { q: ["store or shopping center"], src: "wiki:Ala_Moana_Center", f: {
    "Ala Moana Center": "When it opened in 1959, it was the largest mall in the country.",
    "Longs Drugs": ["CVS bought it in 2008 but kept the Longs name here.", "wiki:Longs_Drugs"]
  } },
  { q: ["military base"], src: "wiki:Pearl_Harbor", f: {
    "Pearl Harbor": "Legend makes it the home of the shark goddess Kaʻahupahau."
  } },
  { q: ["food trend"], src: "wiki:Bubble_tea", f: {
    "Boba": "Bubble tea was born in Taiwan in the 1980s.",
    "Chick-fil-A": ["Its first Hawaiʻi restaurant opened in Kahului on September 1, 2022.", "chick-fil-a.com"]
  } },
  { q: ["mod or accessory"], src: "Haw. Code R. 19-134-2", f: {
    "Lift kit": "State rules class a truck with changed suspension as a reconstructed vehicle."
  } },
  { q: ["locals do on the weekend"], src: "wiki:List_of_Hawaii_state_symbols", f: {
    "Surf": "Heʻe nalu, or surfing, became an official state sport in 1998."
  } },
  { q: ["hot topic, movement"], src: "dictionary", f: {
    "Aloha ʻĀina": "Love of the land. It was also the name of a Hawaiian-language newspaper from 1893."
  } },
  { q: ["college or university"], src: "wiki:University_of_Hawaiʻi_at_Mānoa", f: {
    "University of Hawaiʻi at Mānoa": "It began in 1907 as a college of agriculture and mechanic arts."
  } },
  { q: ["truck or car"], src: "hawaiinewsnow-2019", f: {
    "Toyota Tacoma": "One 2019 study found it sells here at over seven times the national average."
  } },
  { q: ["slipper (flip-flop)"], src: "hawaiimagazine-slippers", f: {
    "Island Slipper": "An Oʻahu maker, and the last original factory still making all its slippers here."
  } },
  { q: ["find in a local house"], src: "hawaiimagazine-questions", f: {
    "Slippers at the door": "The custom grew from Hawaiian, Chinese and Japanese ways in plantation days."
  } },
  { q: ["clothing or streetwear"], src: "shop-eat-surf-outdoor.com", f: {
    "Local Motion": "It started in 1977 as a tiny shop on Oʻahu selling T-shirts and boardshorts."
  } }
];
