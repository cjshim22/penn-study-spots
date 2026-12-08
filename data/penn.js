/*
  PENN STUDY SPOT DATA
  ====================
  This is the only file you need to edit to add or change a Penn study spot.
  (To add a whole new campus or city, see the README.)
  Each spot is one { ... } block. Copy an existing block, paste it, and change the values.

  Field guide:
    id        short unique name, lowercase with dashes (used in links)
    name      the name people see
    short     short label shown on the map
    building  where it is
    type      one of: "library", "academic", "student-center", "cafe", "outdoor"
    lat, lng  map position. Find it by right-clicking a spot in Google Maps.
    noise     1 = silent, 2 = quiet, 3 = soft chatter, 4 = lively, 5 = loud
    group     true if it's good for group work
    outlets   1 = few, 2 = some, 3 = plenty
    food      true if food or coffee is inside or right next door
    bookable  true if you can reserve a room
    rating    average survey rating out of 5, or null if nobody has rated it yet
    votes     how many people rated it
    favorites (optional) survey "favorite places" answers: named = how many listed it, first = how many put it #1
    hours     opening hours by day, as [open, close] in 24-hour time.
              Use numbers past 24 for after midnight (26 = 2am). null = closed.
              Days: sun, mon, tue, wed, thu, fri, sat
    tags      short labels shown on the card
    about     one or two sentences
    tips      insider tips (list)
    link      official website (optional)
    commonsPhoto  (optional) file name of a free photo on Wikimedia Commons, shown until you add your own.
                  Your own photo goes in assets/photos/<id>.jpg and always shows on top.
    survey    true if this spot was on the original Study Spots@Penn survey map
    quotes    real student quotes from the survey: [{ text: "...", by: "E.L." }] (initials only, to keep people anonymous)

  Hours are typical semester hours and change during breaks and finals,
  so the site always links to the official hours too.
*/

registerCampus({
  id: "penn",
  name: "University of Pennsylvania",
  short: "Penn",
  city: "Philadelphia",
  timezone: "America/New_York",
  center: [39.9518, -75.1950],
  zoom: 16,
  hoursLink: "https://www.library.upenn.edu/about/hours",
  // About the survey (Nov 2025, DSGN 0020)
  survey: { responses: 11, when: "November 2025" },
  spots: [
  {
    id: "van-pelt",
    commonsPhoto: "Van_Pelt_Library_-_UPenn_(53590176501).jpg",
    survey: true,
    name: "Van Pelt Library",
    short: "Van Pelt",
    building: "Van Pelt-Dietrich Library Center, 3420 Walnut St",
    type: "library",
    lat: 39.952599, lng: -75.193901,
    noise: 2, group: true, outlets: 3, food: true, bookable: true,
    favorites: { named: 11, first: 0 },
    rating: 3.18, votes: 11,
    hours: { ...WEEKDAY(8, 24), fri: [8, 21], sat: [10, 21], sun: [10, 24] },
    tags: ["Classic", "Group rooms", "Quiet floors"],
    about: "Penn's main library. The lower floors are social and busy; the higher you go, the quieter it gets.",
    tips: ["The upper floors are the place for silent deep work.", "Weigle Information Commons on the ground floor has bookable group rooms."],
    link: "https://www.library.upenn.edu/spaces/van-pelt"
  },
  {
    id: "fisher-fine-arts",
    commonsPhoto: "Fisher_Fine_Arts_Library_-_UPenn_(53590493459).jpg",
    survey: true,
    name: "Fisher Fine Arts Library",
    short: "Fisher",
    building: "220 S 34th St",
    type: "library",
    lat: 39.951698, lng: -75.192703,
    noise: 1, group: false, outlets: 1, food: false, bookable: false,
    favorites: { named: 7, first: 0 },
    rating: 2.64, votes: 11,
    hours: { ...WEEKDAY(9, 22), fri: [9, 18], sat: [12, 18], sun: [12, 22] },
    tags: ["Beautiful", "Silent", "Historic"],
    about: "The famous red Furness building with a soaring reading room. Easily the most aesthetic place to study on campus.",
    tips: ["Bring a charged laptop: outlets are hard to find.", "The main reading room fills up fast during midterms."],
    link: "https://www.library.upenn.edu/finearts"
  },
  {
    id: "huntsman",
    commonsPhoto: "Huntsman_Hall_at_the_University_of_Pennsylvania.jpg",
    survey: true,
    name: "Huntsman Hall",
    short: "Huntsman",
    building: "3730 Walnut St",
    type: "academic",
    lat: 39.952999, lng: -75.198196,
    noise: 3, group: true, outlets: 3, food: true, bookable: true,
    favorites: { named: 11, first: 7 },
    rating: 4.0, votes: 11,
    hours: { ...WEEKDAY(7, 24), fri: [7, 22], sat: [9, 22], sun: [9, 24] },
    tags: ["Group rooms", "Plenty of outlets", "Wharton"],
    about: "Wharton's home base. Group study rooms on most floors and a busy, energetic atmosphere.",
    tips: ["Wharton students get first pick of the group rooms.", "The forum and the café area are good for casual work."],
    link: "https://www.wharton.upenn.edu/"
  },
  {
    id: "houston-hall",
    commonsPhoto: "The_Spruce_Street_Entrance_of_the_Houston_Hall_of_the_University_of_Pennsylvania.jpg",
    name: "Houston Hall",
    short: "Houston Hall",
    building: "3417 Spruce St",
    type: "student-center",
    lat: 39.951, lng: -75.193901,
    noise: 4, group: true, outlets: 2, food: true, bookable: true,
    rating: null, votes: 0,
    hours: { ...WEEKDAY(7, 24), fri: [7, 24], sat: [9, 24], sun: [9, 24] },
    tags: ["Food court", "Social", "Central"],
    about: "The student union. Grab food downstairs and settle into one of the lounges. Great for group projects, less so for focus.",
    tips: ["The upstairs lounges are calmer than the ground floor."],
    link: "https://www.vpul.upenn.edu/houstonhall/"
  },
  {
    id: "rodin",
    survey: true,
    name: "Rodin College House",
    short: "Rodin",
    building: "3901 Locust Walk",
    type: "student-center",
    lat: 39.953201, lng: -75.201401,
    noise: 2, group: true, outlets: 2, food: false, bookable: false,
    favorites: { named: 1, first: 0 },
    rating: 4.4, votes: null, // 4.4 comes from the original My Maps pin
    hours: { sun: [0, 24], mon: [0, 24], tue: [0, 24], wed: [0, 24], thu: [0, 24], fri: [0, 24], sat: [0, 24] },
    tags: ["High rise", "Rooftop", "Views", "Spacious"],
    about: "One of Penn's three high-rise college houses. Its top-floor lounge has floor-to-ceiling windows over West Philly, and the building has a computer lab. Access is for residents and their guests.",
    tips: ["Go at sunset for the view.", "Ask a Rodin friend to swipe you in."],
    quotes: [{ text: "I love to study in Rodin's rooftop lounge. It's so spacious and is a refreshing change of scenery.", by: "E.L." }],
    link: "https://rodin.house.upenn.edu/"
  },
  {
    id: "harnwell",
    name: "Harnwell College House",
    short: "Harnwell",
    building: "3820 Locust Walk",
    type: "student-center",
    lat: 39.952301, lng: -75.200203,
    noise: 2, group: true, outlets: 2, food: false, bookable: false,
    rating: null, votes: 0,
    hours: { sun: [0, 24], mon: [0, 24], tue: [0, 24], wed: [0, 24], thu: [0, 24], fri: [0, 24], sat: [0, 24] },
    tags: ["High rise", "Views", "Residents"],
    about: "One of Penn's three high-rise college houses, right on Locust Walk, with lounges and study spaces on its upper floors. Access is for residents and their guests.",
    tips: ["Upper-floor lounges have the best views and the fewest people."],
    link: "https://collegehouses.upenn.edu/"
  },
  {
    id: "harrison",
    commonsPhoto: "Harrison_College_House.jpg",
    name: "Harrison College House",
    short: "Harrison",
    building: "3910 Irving St",
    type: "student-center",
    lat: 39.9519, lng: -75.201103,
    noise: 2, group: true, outlets: 2, food: false, bookable: false,
    rating: null, votes: 0,
    hours: { sun: [0, 24], mon: [0, 24], tue: [0, 24], wed: [0, 24], thu: [0, 24], fri: [0, 24], sat: [0, 24] },
    tags: ["High rise", "Views", "Residents"],
    about: "One of Penn's three high-rise college houses, with lounges and study spaces on its upper floors. Access is for residents and their guests.",
    tips: ["Ask a friend who lives there to swipe you in."],
    link: "https://collegehouses.upenn.edu/"
  },
  {
    id: "steinberg-dietrich",
    commonsPhoto: "The_Wharton_School_-_UPenn_20240528.jpg",
    survey: true,
    name: "Steinberg-Dietrich Hall",
    short: "SH-DH",
    building: "3620 Locust Walk",
    type: "academic",
    lat: 39.9519, lng: -75.196098,
    noise: 3, group: true, outlets: 2, food: true, bookable: true,
    favorites: { named: 6, first: 0 },
    rating: 2.27, votes: 11,
    hours: { ...WEEKDAY(7, 23), fri: [7, 20], sat: [9, 20], sun: [9, 23] },
    tags: ["Wharton", "Central", "Group tables"],
    about: "Wharton's original home on Locust Walk, with study tables, group rooms and a café on the ground floor.",
    tips: ["Handy between classes when Huntsman is packed."],
    link: "https://www.wharton.upenn.edu/"
  },
  {
    id: "pcpse",
    commonsPhoto: "Perelman_Center_for_Political_Science_and_Economics_-_UPenn_(53590175871).jpg",
    name: "Perelman Center (PCPSE)",
    short: "PCPSE",
    building: "133 S 36th St",
    type: "academic",
    lat: 39.953368, lng: -75.194596,
    noise: 2, group: true, outlets: 3, food: true, bookable: false,
    rating: null, votes: 0,
    hours: { ...WEEKDAY(7, 23), fri: [7, 20], sat: [9, 20], sun: [9, 23] },
    tags: ["Modern", "Natural light", "Café"],
    about: "The Perelman Center for Political Science and Economics. Bright, modern and comfortable, with a café inside.",
    tips: ["The top-floor seating has great views of Walnut Street."],
    link: "https://pcpse.upenn.edu/"
  },
  {
    id: "biotech-commons",
    name: "Holman Biotech Commons",
    short: "Biotech Commons",
    building: "3610 Hamilton Walk",
    type: "library",
    lat: 39.94961, lng: -75.196009,
    noise: 3, group: true, outlets: 3, food: false, bookable: true,
    rating: null, votes: 0,
    hours: { ...WEEKDAY(8, 24), fri: [8, 20], sat: [10, 20], sun: [10, 24] },
    tags: ["Pre-med favorite", "Group rooms"],
    about: "The health sciences library. Popular with pre-med and nursing students, with lots of group space.",
    tips: ["Quieter than Van Pelt on weeknights."],
    link: "https://www.library.upenn.edu/biomed"
  },
  {
    id: "amy-gutmann-hall",
    survey: true,
    name: "Amy Gutmann Hall",
    short: "Amy Gutmann Hall",
    building: "3333 Chestnut St",
    type: "academic",
    lat: 39.954478, lng: -75.191193,
    noise: 3, group: true, outlets: 3, food: false, bookable: true,
    favorites: { named: 1, first: 0 },
    rating: null, votes: 0,
    hours: { ...WEEKDAY(7, 24), fri: [7, 22], sat: [9, 22], sun: [9, 24] },
    tags: ["Newest building", "Data science", "Bright"],
    about: "Penn Engineering's newest building, home to data science. Lots of open seating and big windows.",
    tips: ["Feels less crowded because it's a bit east of the main campus."],
    link: "https://www.seas.upenn.edu/"
  },
  {
    id: "singh-center",
    commonsPhoto: "Singh_Center_for_Nanotechnology_-_UPenn_(53590619770).jpg",
    name: "Singh Center for Nanotechnology",
    short: "Singh Center",
    building: "3205 Walnut St",
    type: "academic",
    lat: 39.952801, lng: -75.188797,
    noise: 1, group: false, outlets: 2, food: false, bookable: false,
    rating: null, votes: 0,
    hours: { ...WEEKDAY(8, 20), fri: [8, 18], sat: null, sun: null },
    tags: ["Hidden gem", "Silent", "Architecture"],
    about: "A striking glass building on the east edge of campus. Few people know you can study in the lobby and the upper landings.",
    tips: ["Great when everywhere else is packed."],
    link: "https://www.nano.upenn.edu/"
  },
  {
    id: "education-commons",
    commonsPhoto: "Franklin_Field_(Philadelphia)-exterior.JPG",
    name: "Education Commons",
    short: "Education Commons",
    building: "Weightman Hall, Franklin Field",
    type: "library",
    lat: 39.950311, lng: -75.189448,
    noise: 2, group: true, outlets: 3, food: false, bookable: true,
    rating: null, votes: 0,
    hours: { ...WEEKDAY(8, 24), fri: [8, 20], sat: [10, 20], sun: [10, 24] },
    tags: ["Athletes' favorite", "Group rooms"],
    about: "A study space tucked under Franklin Field. Calm, with lots of tables and group rooms.",
    tips: ["Enter from the Weightman Hall side on 33rd St."],
    link: "https://www.library.upenn.edu/ec"
  },
  {
    id: "math-physics-library",
    commonsPhoto: "David_Rittenhouse_Laboratory_-_UPenn_(53590618895).jpg",
    name: "Math/Physics/Astronomy Library",
    short: "DRL Library",
    building: "David Rittenhouse Lab, 209 S 33rd St",
    type: "library",
    lat: 39.952099, lng: -75.189903,
    noise: 1, group: false, outlets: 2, food: false, bookable: false,
    rating: null, votes: 0,
    hours: { ...WEEKDAY(9, 22), fri: [9, 17], sat: null, sun: [13, 22] },
    tags: ["Silent", "Problem sets"],
    about: "A small, quiet library in DRL. Ideal for heads-down problem sets.",
    tips: ["Close to the Engineering Quad buildings."],
    link: "https://www.library.upenn.edu/mpa"
  },
  {
    id: "annenberg",
    commonsPhoto: "Annenberg_School_for_Communication_-_UPenn_20240528.jpg",
    name: "Annenberg School Library",
    short: "Annenberg",
    building: "3620 Walnut St",
    type: "library",
    lat: 39.95290, lng: -75.19625,
    noise: 1, group: false, outlets: 2, food: false, bookable: false,
    rating: null, votes: 0,
    hours: { ...WEEKDAY(9, 21), fri: [9, 17], sat: null, sun: null },
    tags: ["Small", "Quiet", "Hidden gem"],
    about: "A small, calm library inside the Annenberg School for Communication.",
    tips: ["Rarely crowded, even during finals."],
    link: "https://www.asc.upenn.edu/research/library"
  },
  {
    id: "arch",
    commonsPhoto: "Gabled_brick_facade_of_the_ARCH,_University_of_Pennsylvania,_Philadelphia.jpg",
    name: "ARCH Building",
    short: "ARCH",
    building: "3601 Locust Walk",
    type: "student-center",
    lat: 39.952301, lng: -75.195198,
    noise: 3, group: true, outlets: 2, food: true, bookable: true,
    rating: null, votes: 0,
    hours: { ...WEEKDAY(8, 24), fri: [8, 22], sat: [10, 22], sun: [10, 24] },
    tags: ["Lounges", "Café", "Cozy"],
    about: "Home of several cultural centers with comfy lounges and small meeting rooms on Locust Walk.",
    tips: ["Good backup when Van Pelt is full."],
    link: "https://arch.upenn.edu/"
  },
  {
    id: "kelly-writers-house",
    commonsPhoto: "Kelly_Writers_House.jpg",
    name: "Kelly Writers House",
    short: "Writers House",
    building: "3805 Locust Walk",
    type: "student-center",
    lat: 39.952871, lng: -75.19956,
    noise: 3, group: true, outlets: 1, food: true, bookable: false,
    rating: null, votes: 0,
    hours: { ...WEEKDAY(9, 22), fri: [9, 18], sat: null, sun: null },
    tags: ["Cozy", "Homey", "Creative"],
    about: "A converted Victorian house with couches, a kitchen and a very welcoming vibe.",
    tips: ["Check the events calendar: it can get busy during readings."],
    link: "https://writing.upenn.edu/wh/"
  },
  {
    id: "college-green",
    commonsPhoto: "UPenn_College_Green_2005.jpg",
    name: "College Green",
    short: "College Green",
    building: "In front of Van Pelt, Locust Walk",
    type: "outdoor",
    lat: 39.95200, lng: -75.19400,
    noise: 4, group: true, outlets: 1, food: true, bookable: false,
    rating: null, votes: 0,
    hours: { sun: [0, 24], mon: [0, 24], tue: [0, 24], wed: [0, 24], thu: [0, 24], fri: [0, 24], sat: [0, 24] },
    tags: ["Outdoor", "Sunny days", "Reading"],
    about: "Penn's main lawn. Perfect for reading on a nice day, with the Button and Ben Franklin for company.",
    tips: ["Bring a blanket. Wi-Fi reaches most of the green."],
    link: ""
  },
  {
    id: "penn-museum",
    commonsPhoto: "Penn_Museum's_Warden_Garden_and_Main_Entrance,_Summer_2012.jpg",
    name: "Penn Museum Courtyard",
    short: "Penn Museum",
    building: "3260 South St",
    type: "outdoor",
    lat: 39.949501, lng: -75.191803,
    noise: 2, group: false, outlets: 1, food: true, bookable: false,
    rating: null, votes: 0,
    hours: { ...WEEKDAY(10, 17), fri: [10, 17], sat: [10, 17], sun: [10, 17] },
    tags: ["Outdoor", "Peaceful", "Garden"],
    about: "A peaceful garden courtyard at the Penn Museum. Free for Penn students with a PennCard.",
    tips: ["The museum café is right inside."],
    link: "https://www.penn.museum/"
  },
  {
    id: "starbucks-1920",
    survey: true,
    name: "1920 Commons Starbucks",
    short: "Starbucks (1920 Commons)",
    building: "3800 Locust Walk",
    type: "cafe",
    lat: 39.952301, lng: -75.199402,
    noise: 4, group: true, outlets: 2, food: true, bookable: false,
    rating: null, votes: 0,
    hours: { ...WEEKDAY(7, 22), fri: [7, 20], sat: [8, 20], sun: [8, 22] },
    tags: ["Coffee", "Busy", "Background noise"],
    about: "Coffee plus background chatter, for people who focus better with noise around them.",
    tips: ["Seats are scarce around noon."],
    link: ""
  },
  {
    id: "perry-world-house",
    commonsPhoto: "Perry_World_House_at_the_University_of_Pennsylvania.jpg",
    name: "Perry World House",
    short: "Perry World House",
    building: "3803 Locust Walk",
    type: "academic",
    lat: 39.952793, lng: -75.199322,
    noise: 2, group: true, outlets: 2, food: false, bookable: false,
    rating: null, votes: 0,
    hours: { ...WEEKDAY(9, 21), fri: [9, 17], sat: null, sun: null },
    tags: ["Hidden gem", "Bright", "Calm"],
    about: "A modern glass building on Locust Walk with a calm, sunny common area that most students walk right past.",
    tips: ["Events sometimes take over the ground floor, so check before you settle in."],
    link: "https://global.upenn.edu/perryworldhouse"
  },
  {
    id: "penn-bookstore",
    commonsPhoto: "PENN_BOOKSTORE_20240528.jpg",
    name: "Penn Bookstore Café",
    short: "Bookstore Café",
    building: "3601 Walnut St",
    type: "cafe",
    lat: 39.9534, lng: -75.195099,
    noise: 3, group: true, outlets: 2, food: true, bookable: false,
    rating: null, votes: 0,
    hours: { ...WEEKDAY(9, 21), fri: [9, 21], sat: [10, 20], sun: [11, 18] },
    tags: ["Coffee", "Casual"],
    about: "The café upstairs in the Penn Bookstore. A relaxed spot for light reading with a coffee.",
    tips: ["Window seats overlook Walnut Street."],
    link: "https://upenn.bncollege.com/"
  }
  ]
});
