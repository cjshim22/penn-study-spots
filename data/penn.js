/*
  PENN STUDY SPOT DATA
  ====================
  This is the only file you need to edit to add or change a Penn study spot.
  (To add a whole new campus or city, see the README.)
  Each spot is one { ... } block. Copy an existing block, paste it, and change the values.

  Field guide:
    id        short unique name, lowercase with dashes (used in links)
    name      the name people see
    building  where it is
    type      one of: "library", "academic", "student-center", "cafe", "outdoor"
    lat, lng  map position. Find it by right-clicking a spot in Google Maps.
    noise     1 = silent, 2 = quiet, 3 = soft chatter, 4 = lively, 5 = loud
    group     true if it's good for group work
    outlets   1 = few, 2 = some, 3 = plenty
    food      true if food or coffee is inside or right next door
    bookable  true if you can reserve a room
    rating    average rating out of 5 (STARTER VALUES: replace with your survey results)
    votes     how many ratings the average is based on
    hours     opening hours by day, as [open, close] in 24-hour time.
              Use numbers past 24 for after midnight (26 = 2am). null = closed.
              Days: sun, mon, tue, wed, thu, fri, sat
    tags      short labels shown on the card
    about     one or two sentences
    tips      insider tips (list)
    link      official website (optional)
    survey    true if this spot was on the original Study Spots@Penn survey map
    quotes    real student quotes from the survey: [{ text: "...", by: "Name" }]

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
  spots: [
  {
    id: "van-pelt",
    survey: true,
    name: "Van Pelt Library",
    building: "Van Pelt-Dietrich Library Center, 3420 Walnut St",
    type: "library",
    lat: 39.95275, lng: -75.19345,
    noise: 2, group: true, outlets: 3, food: true, bookable: true,
    rating: 4.4, votes: 18,
    hours: { ...WEEKDAY(8, 24), fri: [8, 21], sat: [10, 21], sun: [10, 24] },
    tags: ["Classic", "Group rooms", "Quiet floors"],
    about: "Penn's main library. The lower floors are social and busy; the higher you go, the quieter it gets.",
    tips: ["The upper floors are the place for silent deep work.", "Weigle Information Commons on the ground floor has bookable group rooms."],
    link: "https://www.library.upenn.edu/spaces/van-pelt"
  },
  {
    id: "fisher-fine-arts",
    survey: true,
    name: "Fisher Fine Arts Library",
    building: "220 S 34th St",
    type: "library",
    lat: 39.95165, lng: -75.19290,
    noise: 1, group: false, outlets: 1, food: false, bookable: false,
    rating: 4.8, votes: 21,
    hours: { ...WEEKDAY(9, 22), fri: [9, 18], sat: [12, 18], sun: [12, 22] },
    tags: ["Beautiful", "Silent", "Historic"],
    about: "The famous red Furness building with a soaring reading room. Easily the most aesthetic place to study on campus.",
    tips: ["Bring a charged laptop: outlets are hard to find.", "The main reading room fills up fast during midterms."],
    link: "https://www.library.upenn.edu/finearts"
  },
  {
    id: "huntsman",
    survey: true,
    name: "Huntsman Hall",
    building: "3730 Walnut St",
    type: "academic",
    lat: 39.95310, lng: -75.19815,
    noise: 3, group: true, outlets: 3, food: true, bookable: true,
    rating: 4.3, votes: 16,
    hours: { ...WEEKDAY(7, 24), fri: [7, 22], sat: [9, 22], sun: [9, 24] },
    tags: ["Group rooms", "Plenty of outlets", "Wharton"],
    about: "Wharton's home base. Group study rooms on most floors and a busy, energetic atmosphere.",
    tips: ["Wharton students get first pick of the group rooms.", "The forum and the café area are good for casual work."],
    link: "https://www.wharton.upenn.edu/"
  },
  {
    id: "houston-hall",
    name: "Houston Hall",
    building: "3417 Spruce St",
    type: "student-center",
    lat: 39.95085, lng: -75.19385,
    noise: 4, group: true, outlets: 2, food: true, bookable: true,
    rating: 3.8, votes: 12,
    hours: { ...WEEKDAY(7, 24), fri: [7, 24], sat: [9, 24], sun: [9, 24] },
    tags: ["Food court", "Social", "Central"],
    about: "The student union. Grab food downstairs and settle into one of the lounges. Great for group projects, less so for focus.",
    tips: ["The upstairs lounges are calmer than the ground floor."],
    link: "https://www.vpul.upenn.edu/houstonhall/"
  },
  {
    id: "rodin",
    survey: true,
    name: "Rodin College House Rooftop Lounge",
    building: "3901 Locust Walk",
    type: "student-center",
    lat: 39.95235, lng: -75.20120,
    noise: 2, group: true, outlets: 2, food: false, bookable: false,
    rating: 4.4, votes: 5,
    hours: { sun: [0, 24], mon: [0, 24], tue: [0, 24], wed: [0, 24], thu: [0, 24], fri: [0, 24], sat: [0, 24] },
    tags: ["Rooftop", "Views", "Spacious"],
    about: "The top-floor lounge of the Rodin high-rise, with floor-to-ceiling windows over West Philly. Access is for residents and their guests.",
    tips: ["Go at sunset for the view.", "Ask a Rodin friend to swipe you in."],
    quotes: [{ text: "I love to study in Rodin's rooftop lounge. It's so spacious and is a refreshing change of scenery.", by: "Eden Lee" }],
    link: "https://rodin.house.upenn.edu/"
  },
  {
    id: "steinberg-dietrich",
    survey: true,
    name: "Steinberg-Dietrich Hall",
    building: "3620 Locust Walk",
    type: "academic",
    lat: 39.95195, lng: -75.19665,
    noise: 3, group: true, outlets: 2, food: true, bookable: true,
    rating: 4.0, votes: 6,
    hours: { ...WEEKDAY(7, 23), fri: [7, 20], sat: [9, 20], sun: [9, 23] },
    tags: ["Wharton", "Central", "Group tables"],
    about: "Wharton's original home on Locust Walk, with study tables, group rooms and a café on the ground floor.",
    tips: ["Handy between classes when Huntsman is packed."],
    link: "https://www.wharton.upenn.edu/"
  },
  {
    id: "pcpse",
    name: "Perelman Center (PCPSE)",
    building: "133 S 36th St",
    type: "academic",
    lat: 39.95330, lng: -75.19590,
    noise: 2, group: true, outlets: 3, food: true, bookable: false,
    rating: 4.6, votes: 14,
    hours: { ...WEEKDAY(7, 23), fri: [7, 20], sat: [9, 20], sun: [9, 23] },
    tags: ["Modern", "Natural light", "Café"],
    about: "The Perelman Center for Political Science and Economics. Bright, modern and comfortable, with a café inside.",
    tips: ["The top-floor seating has great views of Walnut Street."],
    link: "https://pcpse.upenn.edu/"
  },
  {
    id: "biotech-commons",
    name: "Biotech Commons",
    building: "Biomedical Library, Johnson Pavilion",
    type: "library",
    lat: 39.94965, lng: -75.19610,
    noise: 3, group: true, outlets: 3, food: false, bookable: true,
    rating: 4.1, votes: 9,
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
    building: "3333 Chestnut St",
    type: "academic",
    lat: 39.95460, lng: -75.19100,
    noise: 3, group: true, outlets: 3, food: false, bookable: true,
    rating: 4.5, votes: 8,
    hours: { ...WEEKDAY(7, 24), fri: [7, 22], sat: [9, 22], sun: [9, 24] },
    tags: ["Newest building", "Data science", "Bright"],
    about: "Penn Engineering's newest building, home to data science. Lots of open seating and big windows.",
    tips: ["Feels less crowded because it's a bit east of the main campus."],
    link: "https://www.seas.upenn.edu/"
  },
  {
    id: "singh-center",
    name: "Singh Center for Nanotechnology",
    building: "3205 Walnut St",
    type: "academic",
    lat: 39.95220, lng: -75.18860,
    noise: 1, group: false, outlets: 2, food: false, bookable: false,
    rating: 4.2, votes: 6,
    hours: { ...WEEKDAY(8, 20), fri: [8, 18], sat: null, sun: null },
    tags: ["Hidden gem", "Silent", "Architecture"],
    about: "A striking glass building on the east edge of campus. Few people know you can study in the lobby and the upper landings.",
    tips: ["Great when everywhere else is packed."],
    link: "https://www.nano.upenn.edu/"
  },
  {
    id: "education-commons",
    name: "Education Commons",
    building: "Weightman Hall, Franklin Field",
    type: "library",
    lat: 39.95040, lng: -75.19015,
    noise: 2, group: true, outlets: 3, food: false, bookable: true,
    rating: 4.0, votes: 7,
    hours: { ...WEEKDAY(8, 24), fri: [8, 20], sat: [10, 20], sun: [10, 24] },
    tags: ["Athletes' favorite", "Group rooms"],
    about: "A study space tucked under Franklin Field. Calm, with lots of tables and group rooms.",
    tips: ["Enter from the Weightman Hall side on 33rd St."],
    link: "https://www.library.upenn.edu/ec"
  },
  {
    id: "math-physics-library",
    name: "Math/Physics/Astronomy Library",
    building: "David Rittenhouse Lab, 209 S 33rd St",
    type: "library",
    lat: 39.95220, lng: -75.19030,
    noise: 1, group: false, outlets: 2, food: false, bookable: false,
    rating: 3.9, votes: 5,
    hours: { ...WEEKDAY(9, 22), fri: [9, 17], sat: null, sun: [13, 22] },
    tags: ["Silent", "Problem sets"],
    about: "A small, quiet library in DRL. Ideal for heads-down problem sets.",
    tips: ["Close to the Engineering Quad buildings."],
    link: "https://www.library.upenn.edu/mpa"
  },
  {
    id: "annenberg",
    name: "Annenberg School Library",
    building: "3620 Walnut St",
    type: "library",
    lat: 39.95290, lng: -75.19625,
    noise: 1, group: false, outlets: 2, food: false, bookable: false,
    rating: 4.0, votes: 6,
    hours: { ...WEEKDAY(9, 21), fri: [9, 17], sat: null, sun: null },
    tags: ["Small", "Quiet", "Hidden gem"],
    about: "A small, calm library inside the Annenberg School for Communication.",
    tips: ["Rarely crowded, even during finals."],
    link: "https://www.asc.upenn.edu/research/library"
  },
  {
    id: "arch",
    name: "ARCH Building",
    building: "3601 Locust Walk",
    type: "student-center",
    lat: 39.95210, lng: -75.19590,
    noise: 3, group: true, outlets: 2, food: true, bookable: true,
    rating: 3.9, votes: 7,
    hours: { ...WEEKDAY(8, 24), fri: [8, 22], sat: [10, 22], sun: [10, 24] },
    tags: ["Lounges", "Café", "Cozy"],
    about: "Home of several cultural centers with comfy lounges and small meeting rooms on Locust Walk.",
    tips: ["Good backup when Van Pelt is full."],
    link: "https://arch.upenn.edu/"
  },
  {
    id: "kelly-writers-house",
    name: "Kelly Writers House",
    building: "3805 Locust Walk",
    type: "student-center",
    lat: 39.95225, lng: -75.19975,
    noise: 3, group: true, outlets: 1, food: true, bookable: false,
    rating: 4.3, votes: 5,
    hours: { ...WEEKDAY(9, 22), fri: [9, 18], sat: null, sun: null },
    tags: ["Cozy", "Homey", "Creative"],
    about: "A converted Victorian house with couches, a kitchen and a very welcoming vibe.",
    tips: ["Check the events calendar: it can get busy during readings."],
    link: "https://writing.upenn.edu/wh/"
  },
  {
    id: "college-green",
    name: "College Green",
    building: "In front of Van Pelt, Locust Walk",
    type: "outdoor",
    lat: 39.95200, lng: -75.19400,
    noise: 4, group: true, outlets: 1, food: true, bookable: false,
    rating: 4.2, votes: 11,
    hours: { sun: [0, 24], mon: [0, 24], tue: [0, 24], wed: [0, 24], thu: [0, 24], fri: [0, 24], sat: [0, 24] },
    tags: ["Outdoor", "Sunny days", "Reading"],
    about: "Penn's main lawn. Perfect for reading on a nice day, with the Button and Ben Franklin for company.",
    tips: ["Bring a blanket. Wi-Fi reaches most of the green."],
    link: ""
  },
  {
    id: "penn-museum",
    name: "Penn Museum Courtyard",
    building: "3260 South St",
    type: "outdoor",
    lat: 39.94930, lng: -75.19130,
    noise: 2, group: false, outlets: 1, food: true, bookable: false,
    rating: 4.4, votes: 4,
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
    building: "3800 Locust Walk",
    type: "cafe",
    lat: 39.95265, lng: -75.19945,
    noise: 4, group: true, outlets: 2, food: true, bookable: false,
    rating: 3.6, votes: 9,
    hours: { ...WEEKDAY(7, 22), fri: [7, 20], sat: [8, 20], sun: [8, 22] },
    tags: ["Coffee", "Busy", "Background noise"],
    about: "Coffee plus background chatter, for people who focus better with noise around them.",
    tips: ["Seats are scarce around noon."],
    link: ""
  },
  {
    id: "perry-world-house",
    name: "Perry World House",
    building: "3803 Locust Walk",
    type: "academic",
    lat: 39.95215, lng: -75.19900,
    noise: 2, group: true, outlets: 2, food: false, bookable: false,
    rating: 4.3, votes: 4,
    hours: { ...WEEKDAY(9, 21), fri: [9, 17], sat: null, sun: null },
    tags: ["Hidden gem", "Bright", "Calm"],
    about: "A modern glass building on Locust Walk with a calm, sunny common area that most students walk right past.",
    tips: ["Events sometimes take over the ground floor, so check before you settle in."],
    link: "https://global.upenn.edu/perryworldhouse"
  },
  {
    id: "penn-bookstore",
    name: "Penn Bookstore Café",
    building: "3601 Walnut St",
    type: "cafe",
    lat: 39.95355, lng: -75.19560,
    noise: 3, group: true, outlets: 2, food: true, bookable: false,
    rating: 3.8, votes: 4,
    hours: { ...WEEKDAY(9, 21), fri: [9, 21], sat: [10, 20], sun: [11, 18] },
    tags: ["Coffee", "Casual"],
    about: "The café upstairs in the Penn Bookstore. A relaxed spot for light reading with a coffee.",
    tips: ["Window seats overlook Walnut Street."],
    link: "https://upenn.bncollege.com/"
  }
  ]
});
