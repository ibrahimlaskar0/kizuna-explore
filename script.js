// ===== Meghalaya Complete Trip Planner =====
// Market-researched pricing as of January 2026

// ===== Navigation =====
const navbar = document.querySelector('.navbar');
const hamburger = document.querySelector('.hamburger');
const navLinks = document.querySelector('.nav-links');

window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }
});

hamburger.addEventListener('click', () => {
    navLinks.classList.toggle('active');
});

document.querySelectorAll('.nav-links a').forEach(link => {
    link.addEventListener('click', () => {
        navLinks.classList.remove('active');
    });
});

// ===== Flight Pricing Database (Budget prices, book 2-3 weeks ahead) =====
const flightPrices = {
    delhi: { min: 2800, avg: 3800, max: 5500, duration: "2h 15m", airlines: "IndiGo, SpiceJet, Air India", minBudgetPerPerson: 3000 },
    mumbai: { min: 3500, avg: 4500, max: 7000, duration: "3h 30m", airlines: "IndiGo, SpiceJet, Vistara", minBudgetPerPerson: 3000 },
    bangalore: { min: 3200, avg: 4200, max: 6500, duration: "3h", airlines: "IndiGo, Air India", minBudgetPerPerson: 3000 },
    kolkata: { min: 1800, avg: 2500, max: 3800, duration: "1h 10m", airlines: "IndiGo, SpiceJet", minBudgetPerPerson: 2500 },
    chennai: { min: 3000, avg: 4000, max: 6000, duration: "2h 45m", airlines: "IndiGo, Air India", minBudgetPerPerson: 3000 },
    hyderabad: { min: 2800, avg: 3800, max: 5500, duration: "2h 30m", airlines: "IndiGo, SpiceJet", minBudgetPerPerson: 3000 },
    pune: { min: 3200, avg: 4200, max: 6500, duration: "3h 15m", airlines: "IndiGo via Delhi", minBudgetPerPerson: 3000 },
    guwahati: { min: 0, avg: 0, max: 0, duration: "Already there!", airlines: "N/A", minBudgetPerPerson: 1500, minDays: 1 }
};

// Minimum days required based on origin city
const minDaysRequired = {
    guwahati: 1,
    kolkata: 2,
    delhi: 3,
    mumbai: 3,
    bangalore: 3,
    chennai: 3,
    hyderabad: 3,
    pune: 3
};

// ===== Accommodation Database (Budget-friendly prices) =====
const stays = {
    shillong: [
        { name: "Zostel Shillong", type: "hostel", price: 350, rating: 4.5, area: "Police Bazar", perks: "Free breakfast, common area" },
        { name: "Ri Kynjai Resort", type: "luxury", price: 5500, rating: 4.8, area: "Umiam Lake", perks: "Lake view, spa" },
        { name: "Hotel Polo Towers", type: "mid", price: 1400, rating: 4.2, area: "Police Bazar", perks: "Central location" },
        { name: "Cafe Shillong Bed & Breakfast", type: "budget", price: 700, rating: 4.3, area: "Laitumkhrah", perks: "Cozy, local vibe" },
        { name: "The Heritage Club", type: "mid", price: 1800, rating: 4.4, area: "Lachumiere", perks: "Colonial charm" }
    ],
    cherrapunji: [
        { name: "Jiva Resort", type: "mid", price: 1500, rating: 4.5, area: "Sohra", perks: "Valley view, bonfire" },
        { name: "Cherrapunji Holiday Resort", type: "budget", price: 800, rating: 4.0, area: "Sohra", perks: "Good food, budget-friendly" },
        { name: "By The Way Hostel", type: "hostel", price: 400, rating: 4.4, area: "Sohra", perks: "Backpacker favorite" },
        { name: "Polo Orchid Resort", type: "luxury", price: 3200, rating: 4.6, area: "Sohra", perks: "Best views" }
    ],
    nongriat: [
        { name: "Serene Homestay", type: "homestay", price: 350, rating: 4.7, area: "Nongriat Village", perks: "Near root bridge, home food" },
        { name: "Rainbow Falls Guesthouse", type: "homestay", price: 300, rating: 4.5, area: "Nongriat Village", perks: "Basic but authentic" }
    ],
    dawki: [
        { name: "Pioneer Adventures Camp", type: "camping", price: 800, rating: 4.4, area: "Shnongpdeng", perks: "River camping, activities" },
        { name: "Dawki Riverside Camp", type: "camping", price: 600, rating: 4.2, area: "Dawki", perks: "Budget riverside" }
    ],
    kongthong: [
        { name: "Kongthong Homestay", type: "homestay", price: 450, rating: 4.8, area: "Whistling Village", perks: "Unique cultural experience" }
    ]
};

// ===== Places Database with Real Costs =====
const places = {
    iconic: [
        {
            id: "root_bridge",
            name: "Double Decker Living Root Bridge",
            location: "Nongriat Village",
            district: "East Khasi Hills",
            type: ["adventure", "nature", "trek"],
            duration: "Full day (overnight recommended)",
            difficulty: "Moderate-Hard (3500 steps)",
            entryCost: 0,
            guideCost: 800,
            description: "Trek down 3500 steps through jungle to see the iconic 180-year-old living root bridge. Swimming in natural pool possible.",
            bestTime: "Oct-May, Start by 7 AM",
            tips: "Carry 2L water, energy bars. Trek back up is exhausting. Stay overnight in village.",
            mustTry: "Fresh bamboo shoot curry at homestay"
        },
        {
            id: "dawki",
            name: "Dawki - Umngot River",
            location: "India-Bangladesh Border",
            district: "West Jaintia Hills",
            type: ["relaxation", "photography", "boating"],
            duration: "3-4 hours",
            difficulty: "Easy",
            entryCost: 0,
            boatCost: 1000,
            description: "Crystal clear river where boats appear to float in air. Best clarity in winter months.",
            bestTime: "Nov-April for clearest water, early morning",
            tips: "Go before 9 AM to avoid crowds. Combine with Mawlynnong.",
            mustTry: "Fresh fish pakora at local stalls"
        },
        {
            id: "nohkalikai",
            name: "Nohkalikai Falls",
            location: "Cherrapunji",
            district: "East Khasi Hills", 
            type: ["nature", "photography"],
            duration: "2 hours",
            difficulty: "Easy",
            entryCost: 30,
            description: "India's tallest plunge waterfall at 340m. The blue pool below is mesmerizing.",
            bestTime: "Monsoon for full flow, winter for clear views",
            tips: "Can be foggy - wait for clouds to clear. Tragic legend behind the name.",
            mustTry: "Hot Jadoh from nearby stalls"
        },
        {
            id: "mawlynnong",
            name: "Mawlynnong - Cleanest Village",
            location: "East Khasi Hills",
            district: "East Khasi Hills",
            type: ["cultural", "nature", "photography"],
            duration: "2-3 hours",
            difficulty: "Easy",
            entryCost: 50,
            skyWalkCost: 20,
            description: "Asia's cleanest village with bamboo dustbins, living root bridge, and sky walk.",
            bestTime: "Morning for fewer crowds",
            tips: "Don't litter! Sky walk is safe but thrilling.",
            mustTry: "Local orange honey, betel nut"
        }
    ],
    hidden: [
        {
            id: "krang_suri",
            name: "Krang Suri Falls",
            location: "Jaintia Hills",
            district: "West Jaintia Hills",
            type: ["adventure", "swimming", "nature"],
            duration: "Half day",
            difficulty: "Easy",
            entryCost: 20,
            changingRoom: 10,
            description: "Turquoise blue waterfall pool - one of the most beautiful swimming spots in India.",
            bestTime: "Nov-May, weekdays less crowded",
            tips: "Carry swimwear! Water is cold but refreshing. Basic changing rooms available.",
            mustTry: "Pack a picnic lunch"
        },
        {
            id: "kongthong",
            name: "Kongthong - Whistling Village",
            location: "East Khasi Hills",
            district: "East Khasi Hills",
            type: ["cultural", "unique", "homestay"],
            duration: "Full day / Overnight",
            difficulty: "Easy",
            entryCost: 0,
            guideCost: 500,
            homestayCost: 600,
            description: "Each person has a unique melodic tune (Jingrwai Lawbei) instead of a name. Mothers compose tunes for children.",
            bestTime: "Stay overnight to fully experience",
            tips: "Arrange homestay in advance. Respectful of culture - ask before recording.",
            mustTry: "Home-cooked Khasi dinner with the family"
        },
        {
            id: "shnongpdeng",
            name: "Shnongpdeng",
            location: "Near Dawki",
            district: "West Jaintia Hills",
            type: ["adventure", "camping", "water_sports"],
            duration: "Full day / Overnight",
            difficulty: "Easy-Moderate",
            entryCost: 0,
            cliffJumping: 200,
            kayaking: 400,
            snorkeling: 300,
            camping: 1000,
            description: "Adventure paradise - cliff jumping, kayaking, snorkeling in crystal waters, riverside camping.",
            bestTime: "Oct-April, overnight for full experience",
            tips: "Book camping in advance. Night camping under stars is magical!",
            mustTry: "BBQ dinner by the river"
        },
        {
            id: "wei_sawdong",
            name: "Wei Sawdong Falls",
            location: "Cherrapunji",
            district: "East Khasi Hills",
            type: ["adventure", "trek", "hidden"],
            duration: "4-5 hours",
            difficulty: "Moderate",
            guideCost: 400,
            description: "Three-tiered hidden waterfall through dense forest. Most tourists never find this gem.",
            bestTime: "Oct-May, morning start",
            tips: "Local guide essential. Wear good shoes. Swimming possible at base.",
            mustTry: "Packed lunch in the forest"
        },
        {
            id: "mawphlang",
            name: "Mawphlang Sacred Forest",
            location: "Mawphlang",
            district: "East Khasi Hills",
            type: ["cultural", "nature", "spiritual"],
            duration: "3 hours",
            difficulty: "Easy",
            guideCost: 300,
            description: "800-year-old sacred grove protected by Khasi deity. Nothing can be taken out - not even a leaf.",
            bestTime: "Morning for mystical atmosphere",
            tips: "Guide mandatory. Respect the sacredness. Amazing biodiversity.",
            mustTry: "Traditional tea at Mawphlang village"
        },
        {
            id: "laitlum",
            name: "Laitlum Canyons",
            location: "Smit",
            district: "East Khasi Hills",
            type: ["nature", "photography", "peaceful"],
            duration: "3-4 hours",
            difficulty: "Easy (unless you descend)",
            entryCost: 0,
            description: "Called 'End of the World' - dramatic canyon views. 3000 steps down to villages possible.",
            bestTime: "Sunset is absolutely magical",
            tips: "Arrive by 4 PM for sunset. Carry snacks. Very peaceful.",
            mustTry: "Maggi and chai from the only stall"
        },
        {
            id: "krem_puri",
            name: "Krem Puri Cave",
            location: "Mawsynram",
            district: "East Khasi Hills",
            type: ["adventure", "caving", "unique"],
            duration: "4-5 hours",
            difficulty: "Hard",
            guideCost: 600,
            description: "World's longest sandstone cave at 24.5km. Only 3km is explorable without equipment.",
            bestTime: "Nov-April, not in monsoon",
            tips: "Experience guide essential. Carry torch, wear old clothes. Thrilling!",
            mustTry: "Nothing - focus on not getting stuck!"
        },
        {
            id: "mawryngkhang",
            name: "Mawryngkhang Bamboo Trek",
            location: "Pynursla",
            district: "East Khasi Hills",
            type: ["adventure", "trek", "thrill"],
            duration: "4-5 hours",
            difficulty: "Hard",
            guideCost: 500,
            entryCost: 50,
            description: "Thrilling bamboo bridge across a deep gorge. Not for the faint-hearted!",
            bestTime: "Oct-April, dry season",
            tips: "Strong nerves needed. The bamboo bridge shakes! But safe with guide.",
            mustTry: "Victory chai after surviving"
        },
        {
            id: "umiam_kayak",
            name: "Umiam Lake Kayaking",
            location: "Umiam",
            district: "Ri Bhoi",
            type: ["adventure", "water_sports", "peaceful"],
            duration: "2-3 hours",
            difficulty: "Easy",
            kayakCost: 400,
            boatCost: 250,
            description: "Early morning kayaking on misty lake surrounded by pine trees. Very peaceful.",
            bestTime: "6-8 AM for mist and calm waters",
            tips: "Book at Umiam Water Sports Complex. Life jackets provided.",
            mustTry: "Breakfast at lakeside"
        },
        {
            id: "mawsynram",
            name: "Mawsynram",
            location: "Mawsynram",
            district: "East Khasi Hills",
            type: ["unique", "nature", "offbeat"],
            duration: "Full day",
            difficulty: "Easy",
            guideCost: 300,
            description: "Wettest place on Earth! Mawjymbuin Cave has natural Shiva lingam. Less crowded than Cherrapunji.",
            bestTime: "Monsoon for the experience, winter for comfort",
            tips: "Carry rain gear always. Stone-living root bridge nearby.",
            mustTry: "Local bamboo shoot pickle"
        }
    ]
};

// ===== Food Database (Budget-friendly) =====
const food = {
    dishes: [
        { name: "Jadoh", description: "Red rice with pork", price: 70, vegOption: false, mustTry: true },
        { name: "Doh Neiiong", description: "Pork with black sesame", price: 120, vegOption: false, mustTry: true },
        { name: "Dohkhlieh", description: "Pork salad with onions", price: 80, vegOption: false, mustTry: true },
        { name: "Tungrymbai", description: "Fermented soybean", price: 50, vegOption: true, mustTry: false },
        { name: "Ki Kpu", description: "Khasi-style rice beer", price: 40, vegOption: true, mustTry: true },
        { name: "Nakham Bitchi", description: "Dry fish chutney", price: 40, vegOption: false, mustTry: false },
        { name: "Pumaloi", description: "Steamed rice cakes", price: 35, vegOption: true, mustTry: true },
        { name: "Jhur Jur", description: "Khasi pickle variety", price: 25, vegOption: true, mustTry: false }
    ],
    experiences: [
        { name: "Home-Cooked Feast", price: 300, duration: "2-3 hours", description: "Full meal with family, 5+ dishes, stories" },
        { name: "Iewduh Market Tour", price: 350, duration: "3 hours", description: "Asia's largest organic market, taste everything" },
        { name: "Cooking Class", price: 400, duration: "3 hours", description: "Learn Jadoh & Dohneiiong, eat what you cook" },
        { name: "Rice Beer Tasting", price: 150, duration: "1.5 hours", description: "Visit local brewery, taste varieties" }
    ],
    dailyBudget: {
        budget: 300,
        comfort: 500,
        foodie: 800
    }
};

// ===== Transport Database (Budget-friendly) =====
const transport = {
    guwahatiToShillong: [
        { type: "Shared Sumo/Tavera", price: 200, duration: "3 hours", from: "Paltan Bazar", frequency: "Every 30 min" },
        { type: "ASTC/MSRTC Bus", price: 120, duration: "4 hours", from: "ISBT", frequency: "Every hour" },
        { type: "Private Taxi", price: 2200, duration: "2.5 hours", from: "Any", frequency: "On demand" }
    ],
    localShillong: [
        { type: "Shared Taxi", pricePerDay: 300, notes: "Fixed routes, cheap" },
        { type: "City Taxi", pricePerKm: 12, notes: "Metered, flexible" }
    ],
    dayTrips: [
        { route: "Shillong-Cherrapunji-Shillong", shared: 350, private: 2200 },
        { route: "Shillong-Dawki-Mawlynnong-Shillong", shared: 400, private: 2500 },
        { route: "Shillong-Jaintia Hills", shared: 350, private: 2200 },
        { route: "Shillong-Mawphlang", shared: 200, private: 1500 }
    ],
    rental: [
        { type: "Scooty", pricePerDay: 450, deposit: 1500 },
        { type: "Bike (Royal Enfield)", pricePerDay: 900, deposit: 4000 }
    ]
};

// ===== Available Destinations =====
const availableDestinations = {
    meghalaya: { name: "Meghalaya", tagline: "Abode of Clouds", available: true },
    kashmir: { name: "Kashmir", tagline: "Paradise on Earth", available: false },
    rajasthan: { name: "Rajasthan", tagline: "Land of Kings", available: false },
    kerala: { name: "Kerala", tagline: "God's Own Country", available: false },
    himachal: { name: "Himachal Pradesh", tagline: "Dev Bhoomi", available: false },
    goa: { name: "Goa", tagline: "Pearl of the Orient", available: false },
    ladakh: { name: "Ladakh", tagline: "Land of High Passes", available: false },
    sikkim: { name: "Sikkim", tagline: "Hidden Kingdom", available: false },
    uttarakhand: { name: "Uttarakhand", tagline: "Land of Gods", available: false },
    northeast: { name: "Northeast India", tagline: "Seven Sisters", available: false }
};

// ===== MAIN TRIP PLANNER FUNCTION =====
function planCompleteTrip() {
    const destination = document.getElementById('destination').value;
    const fromCity = document.getElementById('fromCity').value;
    const budget = parseInt(document.getElementById('budget').value);
    const days = parseInt(document.getElementById('days').value);
    const travelers = parseInt(document.getElementById('travelers').value);

    // Check if destination is available
    if (!availableDestinations[destination]?.available) {
        alert(`${availableDestinations[destination]?.name || 'This destination'} is coming soon! 🚀\n\nCurrently, only Meghalaya is available. Stay tuned for more destinations!`);
        return;
    }

    if (!budget) {
        alert('Please enter your budget!');
        return;
    }

    // Get minimum requirements based on city
    const flightData = flightPrices[fromCity];
    const minBudgetPerPerson = flightData.minBudgetPerPerson || 3000;
    const minDays = minDaysRequired[fromCity] || 3;
    const budgetPerPerson = Math.floor(budget / travelers);

    // Validate minimum budget per person
    if (budgetPerPerson < minBudgetPerPerson) {
        const cityName = fromCity.charAt(0).toUpperCase() + fromCity.slice(1);
        alert(`Minimum budget required is ₹${minBudgetPerPerson.toLocaleString('en-IN')} per person for travelers from ${cityName}.\n\nYour current budget per person: ₹${budgetPerPerson.toLocaleString('en-IN')}\n\nPlease increase your total budget to at least ₹${(minBudgetPerPerson * travelers).toLocaleString('en-IN')} for ${travelers} traveler(s).`);
        return;
    }

    // Validate minimum days
    if (days < minDays) {
        const cityName = fromCity.charAt(0).toUpperCase() + fromCity.slice(1);
        alert(`Minimum ${minDays} day(s) required for travelers from ${cityName}.\n\nPlease select at least ${minDays} day(s) for a proper Meghalaya experience.`);
        return;
    }

    const tripPlan = generateCompletePlan(fromCity, budget, days, travelers);
    displayCompletePlan(tripPlan);
}

function generateCompletePlan(fromCity, budget, days, travelers) {
    let plan = {
        fromCity,
        budget,
        days,
        travelers,
        perPersonBudget: Math.floor(budget / travelers),
        flights: null,
        itinerary: [],
        totalCost: 0,
        breakdown: {}
    };

    // 1. Calculate Flight Costs
    const flightData = flightPrices[fromCity];
    let flightCost = flightData.avg * 2 * travelers; // Round trip
    
    // Use budget flights if needed
    if (budget < 20000 * travelers) {
        flightCost = flightData.min * 2 * travelers;
    }
    
    plan.flights = {
        ...flightData,
        totalCost: flightCost,
        perPerson: flightData.avg * 2
    };

    // 2. Calculate remaining budget
    let remainingBudget = budget - flightCost;
    let dailyBudget = remainingBudget / days / travelers;

    // 3. Determine accommodation level
    let stayType = "budget";
    if (dailyBudget > 3000) stayType = "mid";
    if (dailyBudget > 5000) stayType = "luxury";
    if (dailyBudget < 1500) stayType = "hostel";

    // 4. Determine transport type
    let transportType = travelers >= 3 ? "private" : "shared";
    if (dailyBudget < 1500) transportType = "shared";

    // 5. Generate day-by-day itinerary
    plan.itinerary = generateDayByDayPlan(days, stayType, transportType, travelers);

    // 6. Calculate total costs
    let accommodationCost = 0;
    let transportCost = 0;
    let activityCost = 0;
    let foodCost = 0;

    plan.itinerary.forEach(day => {
        accommodationCost += day.stay.price * Math.ceil(travelers / 2);
        transportCost += day.transport.cost;
        day.activities.forEach(a => {
            activityCost += (a.cost || 0) * travelers;
        });
        foodCost += day.food.totalCost * travelers;
    });

    plan.breakdown = {
        flights: flightCost,
        accommodation: accommodationCost,
        transport: transportCost,
        activities: activityCost,
        food: foodCost,
        miscellaneous: Math.round((accommodationCost + transportCost + activityCost + foodCost) * 0.1)
    };

    plan.totalCost = Object.values(plan.breakdown).reduce((a, b) => a + b, 0);
    plan.savings = budget - plan.totalCost;

    return plan;
}

function generateDayByDayPlan(days, stayType, transportType, travelers) {
    let itinerary = [];

    // Day plans based on number of days
    const dayPlans = [
        // Day 1: Arrival
        {
            title: "Arrival in Meghalaya",
            theme: "arrival",
            locations: ["Guwahati", "Shillong"],
            activities: [
                { time: "08:00", name: "Flight lands at Guwahati Airport (GAU)", type: "travel", cost: 0 },
                { time: "09:00", name: "Meet our representative, collect welcome kit with local SIM & map", type: "pickup", cost: 0 },
                { time: "09:30", name: "Shared Sumo/Private cab to Shillong (100km, scenic route)", type: "travel", cost: transportType === "private" ? 3000 : 250 },
                { time: "12:30", name: "Check into accommodation in Shillong", type: "stay", cost: 0 },
                { time: "13:00", name: "Lunch at City Hut Dhaba - Try Jadoh (red rice with pork)", type: "food", cost: 150 },
                { time: "15:00", name: "Explore Police Bazar - local shopping, warm clothes if needed", type: "explore", cost: 200 },
                { time: "17:00", name: "Ward's Lake evening walk (₹20 entry)", type: "sightseeing", cost: 20 },
                { time: "19:00", name: "Dinner at Trattoria - Indo-Chinese with Khasi twist", type: "food", cost: 300 }
            ],
            stay: stayType === "hostel" ? stays.shillong[0] : stayType === "mid" ? stays.shillong[2] : stays.shillong[3],
            food: { breakfast: 0, lunch: 150, dinner: 300, snacks: 100, totalCost: 550 }
        },
        // Day 2: Cherrapunji
        {
            title: "Cherrapunji - Land of Waterfalls",
            theme: "waterfalls",
            locations: ["Cherrapunji", "Sohra"],
            activities: [
                { time: "06:30", name: "Early breakfast at hotel - Puri Bhaji or Bread Omelette", type: "food", cost: 100 },
                { time: "07:30", name: "Depart for Cherrapunji (Sohra) - 54km, stunning views", type: "travel", cost: transportType === "private" ? 3000 : 500 },
                { time: "09:00", name: "Nohkalikai Falls viewpoint - India's tallest plunge waterfall", type: "sightseeing", cost: 30 },
                { time: "10:30", name: "Seven Sisters Falls (Nohsngithiang) - best in monsoon", type: "sightseeing", cost: 20 },
                { time: "11:30", name: "Mawsmai Cave - 150m limestone cave exploration", type: "adventure", cost: 50 },
                { time: "12:30", name: "Lunch at local eatery - Try Dohneiiong (pork with sesame)", type: "food", cost: 180 },
                { time: "14:00", name: "Eco Park & Thangkharang Park - view of Bangladesh plains", type: "sightseeing", cost: 70 },
                { time: "16:00", name: "Optional: Start trek to Nongriat OR return to Shillong", type: "activity", cost: 0 },
                { time: "17:00", name: "Check into Cherrapunji stay OR drive back", type: "stay", cost: 0 },
                { time: "19:30", name: "Dinner - Home-style Khasi food at guesthouse", type: "food", cost: 250 }
            ],
            stay: stayType === "hostel" ? stays.cherrapunji[2] : stays.cherrapunji[0],
            food: { breakfast: 100, lunch: 180, dinner: 250, snacks: 50, totalCost: 580 }
        },
        // Day 3: Root Bridge Trek or Dawki
        {
            title: "Living Root Bridge Adventure",
            theme: "trek",
            locations: ["Nongriat", "Tyrna"],
            activities: [
                { time: "05:30", name: "Very early start - light breakfast (you'll need energy!)", type: "food", cost: 80 },
                { time: "06:00", name: "Drive to Tyrna Village - trek starting point (30 min)", type: "travel", cost: 200 },
                { time: "06:30", name: "Begin descent - 3500 steps through jungle (guide: ₹800)", type: "trek", cost: 800 },
                { time: "09:30", name: "Reach Double Decker Living Root Bridge! Photo time!", type: "sightseeing", cost: 0, highlight: true },
                { time: "10:30", name: "Swim in natural rock pool near bridge (refreshing!)", type: "activity", cost: 0 },
                { time: "11:30", name: "Optional: Trek to Rainbow Falls (+2 hours each way)", type: "trek", cost: 0 },
                { time: "13:00", name: "Lunch at village homestay - authentic Khasi thali", type: "food", cost: 150 },
                { time: "14:00", name: "Rest at homestay, interact with villagers", type: "cultural", cost: 0 },
                { time: "15:00", name: "Begin trek back up (harder than going down!)", type: "trek", cost: 0 },
                { time: "18:00", name: "Reach Tyrna, drive back to Cherrapunji", type: "travel", cost: 200 },
                { time: "19:30", name: "Early dinner & rest - you deserve it!", type: "food", cost: 200 }
            ],
            stay: days >= 4 ? stays.nongriat[0] : stays.cherrapunji[0],
            food: { breakfast: 80, lunch: 150, dinner: 200, snacks: 100, totalCost: 530 }
        },
        // Day 4: Dawki & Mawlynnong
        {
            title: "Crystal Waters & Asia's Cleanest Village",
            theme: "scenic",
            locations: ["Dawki", "Mawlynnong", "Shnongpdeng"],
            activities: [
                { time: "06:00", name: "Breakfast and early checkout", type: "food", cost: 100 },
                { time: "06:30", name: "Drive to Dawki via scenic route (80km from Shillong)", type: "travel", cost: transportType === "private" ? 3500 : 600 },
                { time: "09:00", name: "Dawki - Umngot River boating (boats appear floating in air!)", type: "activity", cost: 1000, highlight: true },
                { time: "10:30", name: "Walk to India-Bangladesh border (Zero Point)", type: "sightseeing", cost: 0 },
                { time: "11:30", name: "Shnongpdeng - cliff jumping & kayaking (optional)", type: "adventure", cost: 500 },
                { time: "13:00", name: "Lunch at Shnongpdeng - fresh river fish", type: "food", cost: 200 },
                { time: "14:30", name: "Drive to Mawlynnong - Asia's Cleanest Village", type: "travel", cost: 0 },
                { time: "15:30", name: "Explore Mawlynnong - sky walk, living root bridge", type: "sightseeing", cost: 70, highlight: true },
                { time: "17:00", name: "Drive back to Shillong", type: "travel", cost: 0 },
                { time: "19:30", name: "Dinner at Cafe Shillong - continental with local twist", type: "food", cost: 350 }
            ],
            stay: stays.shillong[stayType === "hostel" ? 0 : 3],
            food: { breakfast: 100, lunch: 200, dinner: 350, snacks: 100, totalCost: 750 }
        },
        // Day 5: Hidden Gems
        {
            title: "Secret Spots & Local Experiences",
            theme: "hidden",
            locations: ["Laitlum", "Mawphlang", "Shillong"],
            activities: [
                { time: "07:00", name: "Breakfast at hotel", type: "food", cost: 100 },
                { time: "08:00", name: "Drive to Mawphlang Sacred Forest (25km)", type: "travel", cost: transportType === "private" ? 2000 : 300 },
                { time: "09:00", name: "Sacred Forest walk with mandatory local guide", type: "cultural", cost: 300, highlight: true },
                { time: "11:30", name: "Traditional tea with village elders", type: "cultural", cost: 50 },
                { time: "12:30", name: "Lunch at local home - full Khasi thali (arranged)", type: "food", cost: 350 },
                { time: "14:00", name: "Drive to Laitlum Canyons via Smit village", type: "travel", cost: 0 },
                { time: "15:00", name: "Explore Smit - see traditional Khasi monoliths", type: "cultural", cost: 0 },
                { time: "16:00", name: "Laitlum Canyons - 'End of the World' viewpoint", type: "sightseeing", cost: 0, highlight: true },
                { time: "18:00", name: "Watch sunset at Laitlum (magical!)", type: "activity", cost: 0 },
                { time: "19:00", name: "Return to Shillong", type: "travel", cost: 0 },
                { time: "20:00", name: "Farewell dinner at Dylan's Cafe - live music nights", type: "food", cost: 400 }
            ],
            stay: stays.shillong[stayType === "hostel" ? 0 : 3],
            food: { breakfast: 100, lunch: 350, dinner: 400, snacks: 50, totalCost: 900 }
        },
        // Day 6: Jaintia Hills / Kongthong
        {
            title: "Jaintia Hills & Whistling Village",
            theme: "cultural",
            locations: ["Krang Suri", "Kongthong"],
            activities: [
                { time: "06:00", name: "Early breakfast and checkout", type: "food", cost: 100 },
                { time: "06:30", name: "Drive to Krang Suri Falls (100km, 3hrs)", type: "travel", cost: transportType === "private" ? 3200 : 500 },
                { time: "09:30", name: "Krang Suri Falls - swim in turquoise pool", type: "adventure", cost: 30, highlight: true },
                { time: "12:00", name: "Drive to Kongthong (Whistling Village)", type: "travel", cost: 0 },
                { time: "13:30", name: "Lunch at Kongthong homestay - home-cooked meal", type: "food", cost: 300 },
                { time: "15:00", name: "Village walk - hear the unique whistling culture", type: "cultural", cost: 500, highlight: true },
                { time: "17:00", name: "Interact with villagers, learn about Jingrwai Lawbei", type: "cultural", cost: 0 },
                { time: "19:00", name: "Dinner with host family - cultural exchange", type: "food", cost: 0 },
                { time: "21:00", name: "Stargazing - no light pollution!", type: "activity", cost: 0 }
            ],
            stay: stays.kongthong[0],
            food: { breakfast: 100, lunch: 300, dinner: 0, snacks: 50, totalCost: 450 }
        },
        // Day 7: Departure or Extension
        {
            title: "Departure Day",
            theme: "departure",
            locations: ["Shillong", "Guwahati"],
            activities: [
                { time: "07:00", name: "Breakfast at homestay/hotel", type: "food", cost: 100 },
                { time: "08:00", name: "Last minute shopping at Police Bazar (spices, honey)", type: "shopping", cost: 500 },
                { time: "09:30", name: "Visit Iewduh Market (Bara Bazar) - Asia's largest", type: "sightseeing", cost: 0 },
                { time: "11:00", name: "Brunch at Mei Ramew's Kitchen - final Jadoh!", type: "food", cost: 150 },
                { time: "12:30", name: "Depart for Guwahati Airport", type: "travel", cost: transportType === "private" ? 3000 : 250 },
                { time: "15:30", name: "Reach airport, check-in", type: "travel", cost: 0 },
                { time: "17:00", name: "Flight back home (evening flights recommended)", type: "travel", cost: 0 }
            ],
            stay: { name: "No stay needed", price: 0 },
            food: { breakfast: 100, lunch: 150, dinner: 0, snacks: 100, totalCost: 350 }
        }
    ];

    // Select days based on trip duration
    for (let i = 0; i < days && i < dayPlans.length; i++) {
        let day = { ...dayPlans[i], dayNumber: i + 1 };
        
        // Adjust stay prices based on type
        if (day.stay && day.stay.price > 0) {
            const stayOptions = getStayForLocation(day.locations[0], stayType);
            if (stayOptions) {
                day.stay = stayOptions;
            }
        }

        // Adjust transport costs
        day.transport = {
            type: transportType,
            cost: transportType === "private" ? 3000 : 400
        };

        itinerary.push(day);
    }

    // If more than 7 days, add extension days
    if (days > 7) {
        const extensionDays = [
            {
                title: "Mawsynram & Cave Exploration",
                theme: "adventure",
                locations: ["Mawsynram"],
                activities: [
                    { time: "07:00", name: "Breakfast", type: "food", cost: 100 },
                    { time: "08:00", name: "Drive to Mawsynram (wettest place on Earth)", type: "travel", cost: 2500 },
                    { time: "10:00", name: "Mawjymbuin Cave - natural Shiva lingam", type: "sightseeing", cost: 50 },
                    { time: "12:00", name: "Local lunch", type: "food", cost: 150 },
                    { time: "14:00", name: "Krem Puri exploration (with guide)", type: "adventure", cost: 600, highlight: true },
                    { time: "18:00", name: "Return to Shillong", type: "travel", cost: 0 },
                    { time: "20:00", name: "Dinner", type: "food", cost: 300 }
                ],
                stay: stays.shillong[2],
                transport: { type: transportType, cost: 2500 },
                food: { breakfast: 100, lunch: 150, dinner: 300, snacks: 50, totalCost: 600 }
            },
            {
                title: "Shnongpdeng Adventure & Camping",
                theme: "adventure",
                locations: ["Shnongpdeng"],
                activities: [
                    { time: "07:00", name: "Drive to Shnongpdeng", type: "travel", cost: 3000 },
                    { time: "10:00", name: "Cliff jumping", type: "adventure", cost: 200 },
                    { time: "11:30", name: "Kayaking", type: "adventure", cost: 400 },
                    { time: "13:00", name: "Lunch by the river", type: "food", cost: 250 },
                    { time: "15:00", name: "Snorkeling in crystal waters", type: "adventure", cost: 300 },
                    { time: "17:00", name: "Set up camp by riverside", type: "activity", cost: 0 },
                    { time: "19:00", name: "BBQ dinner & bonfire", type: "food", cost: 400 },
                    { time: "21:00", name: "Stargazing & sleep in tents", type: "activity", cost: 0 }
                ],
                stay: stays.dawki[0],
                transport: { type: transportType, cost: 3000 },
                food: { breakfast: 150, lunch: 250, dinner: 400, snacks: 100, totalCost: 900 }
            }
        ];

        for (let i = 7; i < days && i < dayPlans.length + extensionDays.length; i++) {
            let day = { ...extensionDays[i - 7], dayNumber: i + 1 };
            itinerary.push(day);
        }
    }

    return itinerary;
}

function getStayForLocation(location, stayType) {
    const locationMap = {
        "Guwahati": "shillong",
        "Shillong": "shillong",
        "Cherrapunji": "cherrapunji",
        "Sohra": "cherrapunji",
        "Nongriat": "nongriat",
        "Tyrna": "nongriat",
        "Dawki": "dawki",
        "Shnongpdeng": "dawki",
        "Mawlynnong": "shillong",
        "Laitlum": "shillong",
        "Mawphlang": "shillong",
        "Krang Suri": "shillong",
        "Kongthong": "kongthong",
        "Mawsynram": "cherrapunji"
    };

    const stayLocation = locationMap[location] || "shillong";
    const stayOptions = stays[stayLocation];
    
    if (!stayOptions) return stays.shillong[0];

    const typeMap = { "hostel": "hostel", "budget": "budget", "mid": "mid", "luxury": "luxury" };
    return stayOptions.find(s => s.type === typeMap[stayType]) || stayOptions[0];
}

function displayCompletePlan(plan) {
    const modal = document.getElementById('resultsModal');
    const container = document.getElementById('resultsContainer');

    const withinBudget = plan.totalCost <= plan.budget;
    const savings = plan.budget - plan.totalCost;
    const savingsPercent = Math.round((savings / plan.budget) * 100);

    container.innerHTML = `
        <div class="modal-body">
        <div class="plan-header">
            <h2><i class="fas fa-route"></i> Your Complete Meghalaya Itinerary</h2>
            <div class="plan-summary">
                <div class="summary-item">
                    <i class="fas fa-plane-departure"></i>
                    <span>${plan.fromCity.charAt(0).toUpperCase() + plan.fromCity.slice(1)} → Guwahati</span>
                </div>
                <div class="summary-item">
                    <i class="fas fa-calendar-check"></i>
                    <span>${plan.days} Days / ${plan.days - 1} Nights</span>
                </div>
                <div class="summary-item">
                    <i class="fas fa-users"></i>
                    <span>${plan.travelers} Traveler${plan.travelers > 1 ? 's' : ''}</span>
                </div>
            </div>
        </div>
        <div class="budget-overview ${withinBudget ? 'within' : 'over'}">
            <div class="budget-main">
                <div class="budget-total">
                    <span class="label">Estimated Total Cost</span>
                    <span class="amount">₹${plan.totalCost.toLocaleString('en-IN')}</span>
                </div>
                <div class="budget-your">
                    <span class="label">Your Budget</span>
                    <span class="amount">₹${plan.budget.toLocaleString('en-IN')}</span>
                </div>
                <div class="budget-diff ${withinBudget ? 'savings' : 'over'}">
                    <span class="label">${withinBudget ? 'You Save' : 'Over Budget'}</span>
                    <span class="amount">${withinBudget ? '' : '-'}₹${Math.abs(savings).toLocaleString('en-IN')}</span>
                </div>
            </div>
            ${plan.travelers > 1 ? `<p class="per-person">Per person: ₹${Math.round(plan.totalCost / plan.travelers).toLocaleString('en-IN')}</p>` : ''}
        </div>

        <div class="cost-breakdown">
            <h3><i class="fas fa-chart-pie"></i> Cost Breakdown</h3>
            <div class="breakdown-grid">
                <div class="breakdown-item">
                    <i class="fas fa-plane"></i>
                    <span class="breakdown-label">Flights (Return)</span>
                    <span class="breakdown-cost">₹${plan.breakdown.flights.toLocaleString('en-IN')}</span>
                </div>
                <div class="breakdown-item">
                    <i class="fas fa-bed"></i>
                    <span class="breakdown-label">Accommodation</span>
                    <span class="breakdown-cost">₹${plan.breakdown.accommodation.toLocaleString('en-IN')}</span>
                </div>
                <div class="breakdown-item">
                    <i class="fas fa-car"></i>
                    <span class="breakdown-label">Transport</span>
                    <span class="breakdown-cost">₹${plan.breakdown.transport.toLocaleString('en-IN')}</span>
                </div>
                <div class="breakdown-item">
                    <i class="fas fa-utensils"></i>
                    <span class="breakdown-label">Food</span>
                    <span class="breakdown-cost">₹${plan.breakdown.food.toLocaleString('en-IN')}</span>
                </div>
                <div class="breakdown-item">
                    <i class="fas fa-ticket-alt"></i>
                    <span class="breakdown-label">Activities</span>
                    <span class="breakdown-cost">₹${plan.breakdown.activities.toLocaleString('en-IN')}</span>
                </div>
                <div class="breakdown-item">
                    <i class="fas fa-ellipsis-h"></i>
                    <span class="breakdown-label">Miscellaneous</span>
                    <span class="breakdown-cost">₹${plan.breakdown.miscellaneous.toLocaleString('en-IN')}</span>
                </div>
            </div>
        </div>

        <div class="flight-info">
            <h3><i class="fas fa-plane-departure"></i> Flight Details</h3>
            <div class="flight-card">
                <div class="flight-route">
                    <span class="city">${plan.fromCity.toUpperCase()}</span>
                    <i class="fas fa-long-arrow-alt-right"></i>
                    <span class="city">GAU</span>
                </div>
                <div class="flight-details">
                    <p><strong>Duration:</strong> ${plan.flights.duration}</p>
                    <p><strong>Airlines:</strong> ${plan.flights.airlines}</p>
                    <p><strong>Approx Cost:</strong> ₹${plan.flights.avg.toLocaleString('en-IN')} - ₹${plan.flights.max.toLocaleString('en-IN')} (one way)</p>
                    <p class="tip"><i class="fas fa-lightbulb"></i> Book 2-3 weeks early for best prices. Morning flights recommended.</p>
                </div>
            </div>
        </div>

        <div class="itinerary-section">
            <h3><i class="fas fa-calendar-alt"></i> Day-by-Day Itinerary</h3>
            ${plan.itinerary.map(day => `
                <div class="day-card">
                    <div class="day-header">
                        <div class="day-number">Day ${day.dayNumber}</div>
                        <div class="day-title">${day.title}</div>
                        <div class="day-locations"><i class="fas fa-map-marker-alt"></i> ${day.locations.join(' → ')}</div>
                    </div>
                    <div class="day-timeline">
                        ${day.activities.map(activity => `
                            <div class="timeline-item ${activity.highlight ? 'highlight' : ''} ${activity.type}">
                                <div class="time">${activity.time}</div>
                                <div class="activity-content">
                                    <div class="activity-icon">
                                        ${getActivityIcon(activity.type)}
                                    </div>
                                    <div class="activity-details">
                                        <span class="activity-name">${activity.name}</span>
                                        ${activity.cost > 0 ? `<span class="activity-cost">₹${activity.cost}</span>` : ''}
                                    </div>
                                </div>
                            </div>
                        `).join('')}
                    </div>
                    <div class="day-footer">
                        <div class="stay-info">
                            <i class="fas fa-bed"></i>
                            <span><strong>${day.stay.name}</strong> ${day.stay.price > 0 ? `- ₹${day.stay.price}/night` : ''}</span>
                            ${day.stay.perks ? `<span class="perks">${day.stay.perks}</span>` : ''}
                        </div>
                        <div class="food-info">
                            <i class="fas fa-utensils"></i>
                            <span>Meals: ₹${day.food.totalCost}/person</span>
                        </div>
                    </div>
                </div>
            `).join('')}
        </div>

        <div class="packing-section">
            <h3><i class="fas fa-suitcase"></i> Packing Essentials</h3>
            <div class="packing-grid">
                <div class="packing-category">
                    <h4>Clothing</h4>
                    <ul>
                        <li>Rain jacket (must!)</li>
                        <li>Warm layers (it gets cold)</li>
                        <li>Comfortable trekking shoes</li>
                        <li>Swimwear</li>
                    </ul>
                </div>
                <div class="packing-category">
                    <h4>Essentials</h4>
                    <ul>
                        <li>Power bank (remote areas)</li>
                        <li>Torch/headlamp</li>
                        <li>First aid basics</li>
                        <li>Reusable water bottle</li>
                    </ul>
                </div>
                <div class="packing-category">
                    <h4>Documents</h4>
                    <ul>
                        <li>ID proof (Aadhar/Passport)</li>
                        <li>Flight tickets</li>
                        <li>Hotel bookings</li>
                        <li>Cash (ATMs rare in villages)</li>
                    </ul>
                </div>
            </div>
        </div>

        <div class="book-section">
            <h3>🎯 Ready to Book This Trip?</h3>
            <p>We'll handle all bookings - flights, stays, transport, guides & food experiences!</p>
            <div class="book-buttons">
                <button class="cta-btn primary" onclick="bookTrip()">
                    <i class="fab fa-whatsapp"></i> Book via WhatsApp
                </button>
                <button class="cta-btn secondary" onclick="downloadPlan()">
                    <i class="fas fa-download"></i> Download PDF
                </button>
            </div>
            <p class="note">No advance payment required. Pay as you go!</p>
        </div>
        </div>
    `;

    modal.classList.add('active');
    document.body.style.overflow = 'hidden';
}

function getActivityIcon(type) {
    const icons = {
        travel: '<i class="fas fa-car"></i>',
        food: '<i class="fas fa-utensils"></i>',
        sightseeing: '<i class="fas fa-camera"></i>',
        adventure: '<i class="fas fa-hiking"></i>',
        trek: '<i class="fas fa-mountain"></i>',
        activity: '<i class="fas fa-star"></i>',
        cultural: '<i class="fas fa-landmark"></i>',
        shopping: '<i class="fas fa-shopping-bag"></i>',
        stay: '<i class="fas fa-bed"></i>',
        pickup: '<i class="fas fa-handshake"></i>',
        explore: '<i class="fas fa-walking"></i>'
    };
    return icons[type] || '<i class="fas fa-circle"></i>';
}

function showSampleItinerary() {
    document.getElementById('fromCity').value = 'delhi';
    document.getElementById('budget').value = 25000;
    document.getElementById('days').value = '5';
    document.getElementById('travelers').value = '2';
    planCompleteTrip();
}

function bookTrip() {
    const fromCity = document.getElementById('fromCity').value;
    const budget = document.getElementById('budget').value;
    const days = document.getElementById('days').value;
    const travelers = document.getElementById('travelers').value;
    
    const message = encodeURIComponent(
        `Hi Kizuna Explore! 🏔️\n\n` +
        `I want to book a Meghalaya trip:\n` +
        `📍 From: ${fromCity}\n` +
        `💰 Budget: ₹${budget}\n` +
        `📅 Days: ${days}\n` +
        `👥 Travelers: ${travelers}\n\n` +
        `Please help me plan and book!`
    );
    window.open(`https://wa.me/919876543210?text=${message}`, '_blank');
}

function downloadPlan() {
    alert('PDF download feature coming soon! For now, take a screenshot or contact us on WhatsApp.');
}

function closeModal() {
    document.getElementById('resultsModal').classList.remove('active');
    document.body.style.overflow = '';
}

document.getElementById('resultsModal').addEventListener('click', (e) => {
    if (e.target === e.currentTarget) closeModal();
});
document.querySelector('.close-modal').addEventListener('click', closeModal);

// ===== Testimonial Slider =====
const testimonials = document.querySelectorAll('.testimonial-card');
const dots = document.querySelectorAll('.dot');
let currentTestimonial = 0;

function showTestimonial(index) {
    testimonials.forEach((t, i) => {
        t.classList.remove('active');
        dots[i].classList.remove('active');
    });
    testimonials[index].classList.add('active');
    dots[index].classList.add('active');
}

dots.forEach((dot, index) => {
    dot.addEventListener('click', () => {
        currentTestimonial = index;
        showTestimonial(currentTestimonial);
    });
});

setInterval(() => {
    currentTestimonial = (currentTestimonial + 1) % testimonials.length;
    showTestimonial(currentTestimonial);
}, 5000);

// ===== Stats Counter =====
const statNumbers = document.querySelectorAll('.stat-number');
let statsAnimated = false;

function animateStats() {
    statNumbers.forEach(stat => {
        const target = parseInt(stat.dataset.target);
        const duration = 2000;
        const step = target / (duration / 16);
        let current = 0;

        const updateCounter = () => {
            current += step;
            if (current < target) {
                stat.textContent = Math.floor(current).toLocaleString();
                requestAnimationFrame(updateCounter);
            } else {
                stat.textContent = target.toLocaleString() + '+';
            }
        };
        updateCounter();
    });
}

const statsSection = document.querySelector('.stats');
const statsObserver = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting && !statsAnimated) {
            animateStats();
            statsAnimated = true;
        }
    });
}, { threshold: 0.5 });
statsObserver.observe(statsSection);

// ===== Form Handlers =====
document.getElementById('contactForm').addEventListener('submit', function(e) {
    e.preventDefault();
    const button = this.querySelector('button');
    button.innerHTML = '<i class="fas fa-check"></i> Request Sent!';
    button.style.background = '#059669';
    this.reset();
    setTimeout(() => {
        button.innerHTML = 'Get Custom Itinerary';
        button.style.background = '';
    }, 3000);
});

document.querySelector('.newsletter-form').addEventListener('submit', function(e) {
    e.preventDefault();
    const input = this.querySelector('input');
    const button = this.querySelector('button');
    button.innerHTML = '<i class="fas fa-check"></i>';
    input.value = '';
    input.placeholder = 'Subscribed!';
    setTimeout(() => {
        button.innerHTML = '<i class="fas fa-paper-plane"></i>';
        input.placeholder = 'Your email';
    }, 3000);
});

// ===== Scroll Animations =====
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        e.preventDefault();
        const target = document.querySelector(this.getAttribute('href'));
        if (target) {
            target.scrollIntoView({ behavior: 'smooth', block: 'start' });
        }
    });
});

const observerOptions = { threshold: 0.1, rootMargin: '0px 0px -50px 0px' };
const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.style.opacity = '1';
            entry.target.style.transform = 'translateY(0)';
        }
    });
}, observerOptions);

document.querySelectorAll('.feature-card, .step, .destination-card, .gem-card, .food-card').forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(30px)';
    el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    observer.observe(el);
});

document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') closeModal();
});

console.log('🏔️ Kizuna Explore - Complete Meghalaya Trip Planning!');
