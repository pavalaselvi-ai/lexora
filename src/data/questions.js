const questions = {
  Ocean: {
    Easy: [
      // LEVEL 1
      {
        answer: "WHALE",
        clue: "The largest animal in the ocean",
      },
      {
        answer: "SHARK",
        clue: "A famous predator of the ocean",
      },
      {
        answer: "CORAL",
        clue: "Colorful structure found in reefs",
      },
      {
        answer: "WAVE",
        clue: "Moving water that reaches the shore",
      },
      {
        answer: "FISH",
        clue: "An animal that lives underwater",
      },

      // LEVEL 2
      {
        answer: "DOLPHIN",
        clue: "A smart marine mammal known for jumping",
      },
      {
        answer: "OCTOPUS",
        clue: "A sea animal with eight arms",
      },
      {
        answer: "TURTLE",
        clue: "A reptile that swims in the ocean",
      },
      {
        answer: "SEAL",
        clue: "A marine animal that can rest on rocks",
      },
      {
        answer: "CRAB",
        clue: "A sea animal that walks sideways",
      },

      // LEVEL 3
      {
        answer: "JELLYFISH",
        clue: "A soft sea creature with tentacles",
      },
      {
        answer: "SEAHORSE",
        clue: "A tiny sea animal shaped like a horse",
      },
      {
        answer: "STARFISH",
        clue: "A sea creature commonly having five arms",
      },
      {
        answer: "SQUID",
        clue: "A sea creature related to the octopus",
      },
      {
        answer: "SHELL",
        clue: "A hard covering often found on beaches",
      },

      // LEVEL 4
      {
        answer: "LAGOON",
        clue: "A shallow body of water near the sea",
      },
      {
        answer: "BEACH",
        clue: "A sandy area beside the sea",
      },
      {
        answer: "REEF",
        clue: "A rocky or coral structure under the sea",
      },
      {
        answer: "TIDAL",
        clue: "Related to the rise and fall of the sea",
      },
      {
        answer: "CURRENT",
        clue: "A continuous movement of ocean water",
      },
    ],
    Medium: [
      // LEVEL 1
      {
        answer: "LOBSTER",
        clue: "A shelled sea creature with two large claws",
      },
      {
        answer: "PLANKTON",
        clue: "Tiny drifting organisms that feed many sea animals",
      },
      {
        answer: "ANCHOR",
        clue: "A heavy object that keeps a ship from drifting",
      },
      {
        answer: "HARBOR",
        clue: "A sheltered place where ships dock",
      },
      {
        answer: "SALMON",
        clue: "A fish that swims upstream to lay its eggs",
      },

      // LEVEL 2
      {
        answer: "PENGUIN",
        clue: "A flightless bird that swims in cold seas",
      },
      {
        answer: "WALRUS",
        clue: "A tusked marine mammal of Arctic waters",
      },
      {
        answer: "MANATEE",
        clue: "A gentle sea cow found in warm waters",
      },
      {
        answer: "PIRATE",
        clue: "A robber who attacks ships at sea",
      },
      {
        answer: "SEAWEED",
        clue: "Plant-like growth that floats or grows underwater",
      },

      // LEVEL 3
      {
        answer: "SUBMARINE",
        clue: "A vessel that travels underwater",
      },
      {
        answer: "TRENCH",
        clue: "A deep, narrow valley on the ocean floor",
      },
      {
        answer: "MANGROVE",
        clue: "A tree that grows in salty coastal water",
      },
      {
        answer: "BARNACLE",
        clue: "A small creature that sticks to rocks and ships",
      },
      {
        answer: "SEAGULL",
        clue: "A coastal bird that often steals snacks",
      },

      // LEVEL 4
      {
        answer: "TSUNAMI",
        clue: "A giant wave caused by an undersea earthquake",
      },
      {
        answer: "ESTUARY",
        clue: "The place where a river meets the sea",
      },
      {
        answer: "ICEBERG",
        clue: "A huge chunk of ice floating in the sea",
      },
      {
        answer: "SALINITY",
        clue: "A measure of how salty water is",
      },
      {
        answer: "PEARL",
        clue: "A gem formed inside an oyster",
      },
    ],
    Hard: [
      // LEVEL 1
      {
        answer: "STINGRAY",
        clue: "A flat fish with a venomous tail spine",
      },
      {
        answer: "BARRACUDA",
        clue: "A fast, fierce fish with sharp teeth",
      },
      {
        answer: "NARWHAL",
        clue: "The unicorn of the sea, with a long tusk",
      },
      {
        answer: "CLOWNFISH",
        clue: "An orange fish that lives among sea anemones",
      },
      {
        answer: "PORPOISE",
        clue: "A small relative of dolphins with a blunt snout",
      },

      // LEVEL 2
      {
        answer: "HAMMERHEAD",
        clue: "A shark with a flattened head shaped like a tool",
      },
      {
        answer: "ANEMONE",
        clue: "A flower-like animal that stings with tentacles",
      },
      {
        answer: "KRILL",
        clue: "Tiny shrimp-like food of baleen whales",
      },
      {
        answer: "SPONGE",
        clue: "A simple animal that filters water through pores",
      },
      {
        answer: "MANTARAY",
        clue: "A giant winged fish that glides through the water",
      },

      // LEVEL 3
      {
        answer: "BENTHIC",
        clue: "Relating to the seafloor and its creatures",
      },
      {
        answer: "UPWELLING",
        clue: "Rising of cold, nutrient-rich water to the surface",
      },
      {
        answer: "SEAMOUNT",
        clue: "An underwater mountain",
      },
      {
        answer: "PELAGIC",
        clue: "Living in the open sea, far from shore",
      },
      {
        answer: "DOLDRUMS",
        clue: "A windless region near the equator at sea",
      },

      // LEVEL 4
      {
        answer: "ATOLL",
        clue: "A ring-shaped coral island",
      },
      {
        answer: "TIDEPOOL",
        clue: "A rocky shoreline pool left behind by the retreating sea",
      },
      {
        answer: "SONAR",
        clue: "A sound-based system for finding objects underwater",
      },
      {
        answer: "ABYSS",
        clue: "A deep, seemingly bottomless part of the ocean",
      },
      {
        answer: "MARINER",
        clue: "A sailor who works on ships",
      },
    ],
  },

  Space: {
    Easy: [
      // LEVEL 1
      {
        answer: "MOON",
        clue: "Earth's natural satellite",
      },
      {
        answer: "MARS",
        clue: "The red planet",
      },
      {
        answer: "STAR",
        clue: "A bright object seen in the night sky",
      },
      {
        answer: "SUN",
        clue: "The star at the center of our solar system",
      },
      {
        answer: "EARTH",
        clue: "The planet we live on",
      },

      // LEVEL 2
      {
        answer: "VENUS",
        clue: "The second planet from the Sun",
      },
      {
        answer: "JUPITER",
        clue: "The largest planet in our solar system",
      },
      {
        answer: "SATURN",
        clue: "The planet famous for its rings",
      },
      {
        answer: "ROCKET",
        clue: "A vehicle used to travel into space",
      },
      {
        answer: "COMET",
        clue: "An icy object that travels around the Sun",
      },

      // LEVEL 3
      {
        answer: "MERCURY",
        clue: "The closest planet to the Sun",
      },
      {
        answer: "NEPTUNE",
        clue: "The farthest major planet from the Sun",
      },
      {
        answer: "URANUS",
        clue: "A planet that rotates on its side",
      },
      {
        answer: "ASTEROID",
        clue: "A rocky object that travels through space",
      },
      {
        answer: "GALAXY",
        clue: "A huge collection of stars",
      },

      // LEVEL 4
      {
        answer: "PLANET",
        clue: "A large body that orbits a star",
      },
      {
        answer: "ORBIT",
        clue: "The path of an object around another object",
      },
      {
        answer: "COSMOS",
        clue: "Another word for the universe",
      },
      {
        answer: "ECLIPSE",
        clue: "When one space object blocks another",
      },
      {
        answer: "ASTRONAUT",
        clue: "A person trained to travel into space",
      },
    ],
    Medium: [
      // LEVEL 1
      {
        answer: "TELESCOPE",
        clue: "An instrument for viewing distant stars",
      },
      {
        answer: "SATELLITE",
        clue: "A man-made object that circles Earth",
      },
      {
        answer: "METEOR",
        clue: "A streak of light as a space rock burns up",
      },
      {
        answer: "NEBULA",
        clue: "A giant cloud of gas and dust in space",
      },
      {
        answer: "PULSAR",
        clue: "A rapidly spinning neutron star",
      },

      // LEVEL 2
      {
        answer: "GRAVITY",
        clue: "The force that pulls objects toward each other",
      },
      {
        answer: "SUPERNOVA",
        clue: "The explosion of a massive dying star",
      },
      {
        answer: "CRATER",
        clue: "A bowl-shaped hole left by an impact",
      },
      {
        answer: "MILKYWAY",
        clue: "The galaxy that contains our solar system",
      },
      {
        answer: "LUNAR",
        clue: "Relating to the moon",
      },

      // LEVEL 3
      {
        answer: "ZODIAC",
        clue: "A band of sky with twelve star signs",
      },
      {
        answer: "APOLLO",
        clue: "Name of NASA's moon-landing program",
      },
      {
        answer: "SHUTTLE",
        clue: "A reusable spacecraft that flew like a plane",
      },
      {
        answer: "METEORITE",
        clue: "A space rock that reaches Earth's surface",
      },
      {
        answer: "PLUTO",
        clue: "A dwarf planet once counted as the ninth planet",
      },

      // LEVEL 4
      {
        answer: "QUASAR",
        clue: "An extremely bright core of a distant galaxy",
      },
      {
        answer: "VACUUM",
        clue: "Empty space with no air",
      },
      {
        answer: "SPACESUIT",
        clue: "Protective clothing worn by astronauts",
      },
      {
        answer: "COSMONAUT",
        clue: "A Russian space traveler",
      },
      {
        answer: "PROBE",
        clue: "An unmanned spacecraft sent to explore",
      },
    ],
    Hard: [
      // LEVEL 1
      {
        answer: "EXOPLANET",
        clue: "A planet that orbits a star outside our solar system",
      },
      {
        answer: "PERIHELION",
        clue: "The closest point of an orbit to the Sun",
      },
      {
        answer: "AURORA",
        clue: "Colorful lights seen near the poles",
      },
      {
        answer: "MAGNETAR",
        clue: "A neutron star with an extremely strong magnetic field",
      },
      {
        answer: "SUPERMOON",
        clue: "A full moon that looks larger and brighter",
      },

      // LEVEL 2
      {
        answer: "KUIPER",
        clue: "The belt beyond Neptune full of icy bodies",
      },
      {
        answer: "HUBBLE",
        clue: "A famous space telescope named after an astronomer",
      },
      {
        answer: "VOYAGER",
        clue: "Twin probes launched in 1977 now in interstellar space",
      },
      {
        answer: "CASSINI",
        clue: "The spacecraft that explored Saturn's rings",
      },
      {
        answer: "PARALLAX",
        clue: "An apparent shift used to measure star distances",
      },

      // LEVEL 3
      {
        answer: "REDSHIFT",
        clue: "The stretching of light from receding galaxies",
      },
      {
        answer: "BINARY",
        clue: "A system of two stars orbiting each other",
      },
      {
        answer: "ZENITH",
        clue: "The point directly overhead in the sky",
      },
      {
        answer: "APOGEE",
        clue: "The farthest point of an orbit from Earth",
      },
      {
        answer: "ECLIPTIC",
        clue: "The Sun's apparent path across the sky",
      },

      // LEVEL 4
      {
        answer: "PROTOSTAR",
        clue: "A young star that is still forming",
      },
      {
        answer: "TRANSIT",
        clue: "When a planet crosses in front of its star",
      },
      {
        answer: "SOLSTICE",
        clue: "A day with the longest or shortest daylight",
      },
      {
        answer: "EQUINOX",
        clue: "A time when day and night are nearly equal",
      },
      {
        answer: "STELLAR",
        clue: "Relating to stars",
      },
    ],
  },

  Geography: {
    Easy: [
      // LEVEL 1
      {
        answer: "INDIA",
        clue: "A country in South Asia",
      },
      {
        answer: "ASIA",
        clue: "The largest continent",
      },
      {
        answer: "RIVER",
        clue: "A natural flowing body of water",
      },
      {
        answer: "DESERT",
        clue: "A very dry region with little rainfall",
      },
      {
        answer: "MOUNTAIN",
        clue: "A very high natural landform",
      },

      // LEVEL 2
      {
        answer: "AFRICA",
        clue: "A continent known for its wildlife",
      },
      {
        answer: "EUROPE",
        clue: "A continent located west of Asia",
      },
      {
        answer: "OCEAN",
        clue: "A very large body of salt water",
      },
      {
        answer: "VALLEY",
        clue: "Low land between hills or mountains",
      },
      {
        answer: "ISLAND",
        clue: "Land surrounded by water",
      },

      // LEVEL 3
      {
        answer: "AMERICA",
        clue: "A major landmass in the Western Hemisphere",
      },
      {
        answer: "BRAZIL",
        clue: "The largest country in South America",
      },
      {
        answer: "EGYPT",
        clue: "A country famous for the pyramids",
      },
      {
        answer: "NILE",
        clue: "A famous river in Africa",
      },
      {
        answer: "HIMALAYA",
        clue: "Mountain range containing Mount Everest",
      },

      // LEVEL 4
      {
        answer: "CAPITAL",
        clue: "The main city where a country's government is based",
      },
      {
        answer: "BORDER",
        clue: "A line separating two countries or regions",
      },
      {
        answer: "EQUATOR",
        clue: "An imaginary line around the middle of Earth",
      },
      {
        answer: "CONTINENT",
        clue: "One of Earth's large land areas",
      },
      {
        answer: "PENINSULA",
        clue: "Land almost completely surrounded by water",
      },
    ],
    Medium: [
      // LEVEL 1
      {
        answer: "AUSTRALIA",
        clue: "The only country that is also a continent",
      },
      {
        answer: "CANYON",
        clue: "A deep gorge carved by a river",
      },
      {
        answer: "GLACIER",
        clue: "A slow-moving river of ice",
      },
      {
        answer: "PLATEAU",
        clue: "A flat, elevated area of land",
      },
      {
        answer: "DELTA",
        clue: "Land formed where a river meets the sea",
      },

      // LEVEL 2
      {
        answer: "TUNDRA",
        clue: "A cold, treeless region with frozen ground",
      },
      {
        answer: "SAVANNA",
        clue: "A grassy plain with scattered trees",
      },
      {
        answer: "AMAZON",
        clue: "The world's largest rainforest",
      },
      {
        answer: "SAHARA",
        clue: "The world's largest hot desert",
      },
      {
        answer: "ANDES",
        clue: "The longest mountain range on land",
      },

      // LEVEL 3
      {
        answer: "LATITUDE",
        clue: "Distance north or south of the equator",
      },
      {
        answer: "LONGITUDE",
        clue: "Distance east or west of the prime meridian",
      },
      {
        answer: "HEMISPHERE",
        clue: "One half of the Earth",
      },
      {
        answer: "GLOBE",
        clue: "A round model of the Earth",
      },
      {
        answer: "COMPASS",
        clue: "A tool with a needle that points north",
      },

      // LEVEL 4
      {
        answer: "EVEREST",
        clue: "The highest mountain above sea level",
      },
      {
        answer: "PACIFIC",
        clue: "The largest and deepest ocean",
      },
      {
        answer: "ARCTIC",
        clue: "The frozen region around the North Pole",
      },
      {
        answer: "ATLAS",
        clue: "A book of maps",
      },
      {
        answer: "TROPICS",
        clue: "The warm region between two lines of latitude",
      },
    ],
    Hard: [
      // LEVEL 1
      {
        answer: "MERIDIAN",
        clue: "An imaginary line running from pole to pole",
      },
      {
        answer: "TOPOGRAPHY",
        clue: "The shape and features of land surfaces",
      },
      {
        answer: "ISTHMUS",
        clue: "A narrow strip of land joining two larger areas",
      },
      {
        answer: "FJORD",
        clue: "A narrow sea inlet between steep cliffs",
      },
      {
        answer: "STRAIT",
        clue: "A narrow waterway connecting two seas",
      },

      // LEVEL 2
      {
        answer: "MONSOON",
        clue: "A seasonal wind that brings heavy rain to South Asia",
      },
      {
        answer: "TECTONIC",
        clue: "Relating to the movement of Earth's crustal plates",
      },
      {
        answer: "EROSION",
        clue: "The gradual wearing away of rock and soil",
      },
      {
        answer: "SEDIMENT",
        clue: "Material carried and deposited by water or wind",
      },
      {
        answer: "OASIS",
        clue: "A fertile spot in a desert",
      },

      // LEVEL 3
      {
        answer: "MADAGASCAR",
        clue: "A large island nation off Africa's east coast",
      },
      {
        answer: "GREENLAND",
        clue: "The world's largest island",
      },
      {
        answer: "PATAGONIA",
        clue: "A region at the southern tip of South America",
      },
      {
        answer: "BOSPHORUS",
        clue: "A strait dividing Europe and Asia in Turkey",
      },
      {
        answer: "TIBET",
        clue: "A high plateau called the Roof of the World",
      },

      // LEVEL 4
      {
        answer: "ANTARCTICA",
        clue: "The coldest, driest continent",
      },
      {
        answer: "KALAHARI",
        clue: "A large semi-desert in southern Africa",
      },
      {
        answer: "SIBERIA",
        clue: "A vast cold region of northern Russia",
      },
      {
        answer: "GANGES",
        clue: "India's sacred river",
      },
      {
        answer: "DECCAN",
        clue: "A large plateau covering much of southern India",
      },
    ],
  },

  Nature: {
    Easy: [
      // LEVEL 1
      {
        answer: "TREE",
        clue: "A tall plant with a trunk",
      },
      {
        answer: "FLOWER",
        clue: "A colorful part of many plants",
      },
      {
        answer: "TIGER",
        clue: "A large striped wild cat",
      },
      {
        answer: "EAGLE",
        clue: "A large bird of prey",
      },
      {
        answer: "FOREST",
        clue: "A large area covered with trees",
      },

      // LEVEL 2
      {
        answer: "LION",
        clue: "A large wild cat often called the king of animals",
      },
      {
        answer: "ELEPHANT",
        clue: "The largest land animal",
      },
      {
        answer: "MONKEY",
        clue: "An animal that can climb trees easily",
      },
      {
        answer: "RABBIT",
        clue: "A small animal with long ears",
      },
      {
        answer: "BIRD",
        clue: "An animal covered with feathers",
      },

      // LEVEL 3
      {
        answer: "BUTTERFLY",
        clue: "An insect with colorful wings",
      },
      {
        answer: "GIRAFFE",
        clue: "The tallest land animal",
      },
      {
        answer: "PANDA",
        clue: "A black and white animal that loves bamboo",
      },
      {
        answer: "ZEBRA",
        clue: "An animal with black and white stripes",
      },
      {
        answer: "DEER",
        clue: "A forest animal known for its antlers",
      },

      // LEVEL 4
      {
        answer: "SUNFLOWER",
        clue: "A tall yellow flower that follows the sunlight",
      },
      {
        answer: "VOLCANO",
        clue: "A mountain that can erupt with lava",
      },
      {
        answer: "RAINFOREST",
        clue: "A dense forest with very high rainfall",
      },
      {
        answer: "WATERFALL",
        clue: "Water falling from a great height",
      },
      {
        answer: "BAMBOO",
        clue: "A fast-growing plant loved by pandas",
      },
    ],
    Medium: [
      // LEVEL 1
      {
        answer: "CHEETAH",
        clue: "The fastest land animal",
      },
      {
        answer: "PEACOCK",
        clue: "A bird known for its colorful fan of feathers",
      },
      {
        answer: "LEOPARD",
        clue: "A spotted big cat that climbs trees",
      },
      {
        answer: "KANGAROO",
        clue: "A hopping animal that carries its young in a pouch",
      },
      {
        answer: "GORILLA",
        clue: "The largest living primate",
      },

      // LEVEL 2
      {
        answer: "CACTUS",
        clue: "A spiny plant that stores water in the desert",
      },
      {
        answer: "MUSHROOM",
        clue: "A fungus with a cap and stem",
      },
      {
        answer: "FERN",
        clue: "A leafy plant that reproduces with spores",
      },
      {
        answer: "ORCHID",
        clue: "A delicate flower with many varieties",
      },
      {
        answer: "LOTUS",
        clue: "A water flower sacred in India",
      },

      // LEVEL 3
      {
        answer: "DRAGONFLY",
        clue: "An insect with long thin wings that hovers near ponds",
      },
      {
        answer: "HEDGEHOG",
        clue: "A small mammal covered in spines",
      },
      {
        answer: "CHAMELEON",
        clue: "A lizard that can change its color",
      },
      {
        answer: "FLAMINGO",
        clue: "A pink bird that often stands on one leg",
      },
      {
        answer: "PORCUPINE",
        clue: "An animal covered in sharp quills",
      },

      // LEVEL 4
      {
        answer: "PREDATOR",
        clue: "An animal that hunts other animals",
      },
      {
        answer: "HABITAT",
        clue: "The natural home of a plant or animal",
      },
      {
        answer: "ECOSYSTEM",
        clue: "A community of living things and their environment",
      },
      {
        answer: "MIGRATION",
        clue: "The seasonal movement of animals to another region",
      },
      {
        answer: "CAMOUFLAGE",
        clue: "Natural coloring that helps animals blend in",
      },
    ],
    Hard: [
      // LEVEL 1
      {
        answer: "PLATYPUS",
        clue: "An egg-laying mammal with a duck-like bill",
      },
      {
        answer: "PANGOLIN",
        clue: "A scaly anteater that rolls into a ball",
      },
      {
        answer: "AXOLOTL",
        clue: "A salamander that can regrow lost limbs",
      },
      {
        answer: "OKAPI",
        clue: "A giraffe relative with zebra-like leg stripes",
      },
      {
        answer: "ARMADILLO",
        clue: "A mammal with a bony shell that can curl up",
      },

      // LEVEL 2
      {
        answer: "NECTAR",
        clue: "A sweet liquid that attracts bees to flowers",
      },
      {
        answer: "POLLEN",
        clue: "A powder carried between flowers to make seeds",
      },
      {
        answer: "CANOPY",
        clue: "The upper layer of branches in a forest",
      },
      {
        answer: "SAPLING",
        clue: "A young tree",
      },
      {
        answer: "TENDRIL",
        clue: "A thin curling stem that helps a vine climb",
      },

      // LEVEL 3
      {
        answer: "SYMBIOSIS",
        clue: "A close partnership between two different species",
      },
      {
        answer: "DECOMPOSER",
        clue: "An organism that breaks down dead matter",
      },
      {
        answer: "HERBIVORE",
        clue: "An animal that eats only plants",
      },
      {
        answer: "CARNIVORE",
        clue: "An animal that eats mostly meat",
      },
      {
        answer: "OMNIVORE",
        clue: "An animal that eats both plants and meat",
      },

      // LEVEL 4
      {
        answer: "EXTINCTION",
        clue: "The complete disappearance of a species",
      },
      {
        answer: "ENDANGERED",
        clue: "At serious risk of dying out",
      },
      {
        answer: "WETLAND",
        clue: "Land soaked with water, home to many birds",
      },
      {
        answer: "SANCTUARY",
        clue: "A protected area where wildlife is safe",
      },
      {
        answer: "TAIGA",
        clue: "A vast northern forest of evergreen trees",
      },
    ],
  },

  History: {
    Easy: [
      // LEVEL 1
      {
        answer: "KING",
        clue: "A male ruler of a realm",
      },
      {
        answer: "FORT",
        clue: "A strong building used for defense",
      },
      {
        answer: "EMPIRE",
        clue: "A group of territories ruled by one authority",
      },
      {
        answer: "QUEEN",
        clue: "A female royal ruler",
      },
      {
        answer: "PALACE",
        clue: "A grand residence of royalty",
      },

      // LEVEL 2
      {
        answer: "CASTLE",
        clue: "A large fortified building where rulers lived",
      },
      {
        answer: "CROWN",
        clue: "A symbol worn by a king or queen",
      },
      {
        answer: "WAR",
        clue: "An armed conflict between groups or countries",
      },
      {
        answer: "ARMY",
        clue: "An organized group of soldiers",
      },
      {
        answer: "SWORD",
        clue: "A long weapon used by warriors",
      },

      // LEVEL 3
      {
        answer: "PYRAMID",
        clue: "A famous ancient Egyptian structure",
      },
      {
        answer: "ROMAN",
        clue: "Related to the ancient civilization centered in Rome",
      },
      {
        answer: "ANCIENT",
        clue: "Something belonging to a very old time",
      },
      {
        answer: "TEMPLE",
        clue: "A building used for worship",
      },
      {
        answer: "DYNASTY",
        clue: "A succession of rulers from the same family",
      },

      // LEVEL 4
      {
        answer: "FREEDOM",
        clue: "The condition of being free",
      },
      {
        answer: "REVOLUTION",
        clue: "A major change in government or society",
      },
      {
        answer: "DISCOVERY",
        clue: "Finding something previously unknown",
      },
      {
        answer: "SWARAJ",
        clue: "Self-rule, a goal of India's freedom movement",
      },
      {
        answer: "MONUMENT",
        clue: "A structure built to remember a person or event",
      },
    ],
    Medium: [
      // LEVEL 1
      {
        answer: "PHARAOH",
        clue: "A ruler of ancient Egypt",
      },
      {
        answer: "GLADIATOR",
        clue: "A fighter who battled in Roman arenas",
      },
      {
        answer: "KNIGHT",
        clue: "A medieval warrior who served a lord",
      },
      {
        answer: "ARMOR",
        clue: "Protective metal clothing worn in battle",
      },
      {
        answer: "SAMURAI",
        clue: "A warrior of feudal Japan",
      },

      // LEVEL 2
      {
        answer: "MUGHAL",
        clue: "The dynasty that built the Taj Mahal",
      },
      {
        answer: "ASHOKA",
        clue: "The Mauryan emperor who embraced Buddhism",
      },
      {
        answer: "COLONY",
        clue: "A territory controlled by a distant country",
      },
      {
        answer: "TREATY",
        clue: "A formal agreement between nations",
      },
      {
        answer: "SULTAN",
        clue: "A Muslim monarch, as in medieval India and Turkey",
      },

      // LEVEL 3
      {
        answer: "VIKING",
        clue: "A seafaring Norse raider",
      },
      {
        answer: "ATHENS",
        clue: "The ancient Greek city known for democracy",
      },
      {
        answer: "SPARTA",
        clue: "A Greek city famed for its warriors",
      },
      {
        answer: "MUMMY",
        clue: "A preserved body wrapped in cloth",
      },
      {
        answer: "COLOSSEUM",
        clue: "Rome's giant amphitheater",
      },

      // LEVEL 4
      {
        answer: "MONARCH",
        clue: "A king or queen who rules a country",
      },
      {
        answer: "REBELLION",
        clue: "An organized uprising against authority",
      },
      {
        answer: "SCRIBE",
        clue: "A person who copied documents by hand",
      },
      {
        answer: "ARTIFACT",
        clue: "An object made by people long ago",
      },
      {
        answer: "EXPEDITION",
        clue: "A long journey made for exploration",
      },
    ],
    Hard: [
      // LEVEL 1
      {
        answer: "CHOLA",
        clue: "A South Indian dynasty that built the Brihadisvara Temple",
      },
      {
        answer: "MAURYAN",
        clue: "The empire founded by Chandragupta",
      },
      {
        answer: "GUPTA",
        clue: "The dynasty of India's so-called golden age",
      },
      {
        answer: "HIEROGLYPH",
        clue: "A symbol used in ancient Egyptian writing",
      },
      {
        answer: "CUNEIFORM",
        clue: "One of the earliest writing systems, using wedge shapes",
      },

      // LEVEL 2
      {
        answer: "FEUDAL",
        clue: "A medieval system where land was exchanged for service",
      },
      {
        answer: "CRUSADE",
        clue: "A medieval religious military expedition",
      },
      {
        answer: "BYZANTINE",
        clue: "The later name of the eastern Roman Empire",
      },
      {
        answer: "OTTOMAN",
        clue: "The empire centered in Constantinople until 1922",
      },
      {
        answer: "NAPOLEON",
        clue: "The French emperor defeated at Waterloo",
      },

      // LEVEL 3
      {
        answer: "SENATE",
        clue: "The governing council of ancient Rome",
      },
      {
        answer: "PHALANX",
        clue: "A tight formation of ancient Greek soldiers",
      },
      {
        answer: "MANUSCRIPT",
        clue: "A handwritten document from the past",
      },
      {
        answer: "CHARIOT",
        clue: "A two-wheeled vehicle pulled by horses in ancient battles",
      },
      {
        answer: "AQUEDUCT",
        clue: "A bridge-like structure that carried water in Roman times",
      },

      // LEVEL 4
      {
        answer: "REPUBLIC",
        clue: "A state where power rests with elected representatives",
      },
      {
        answer: "SATYAGRAHA",
        clue: "Gandhi's method of nonviolent resistance",
      },
      {
        answer: "BASTILLE",
        clue: "The Paris prison stormed in 1789",
      },
      {
        answer: "PARTITION",
        clue: "The 1947 division of British India",
      },
      {
        answer: "ARMADA",
        clue: "Spain's great fleet defeated in 1588",
      },
    ],
  },
}

export default questions
