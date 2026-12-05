/**
 * Answer-first short answers (≤ ~60 words) shown directly under each page hero.
 *
 * Every figure here is taken from the page's own verified GEO config
 * (lib/country-itinerary-geo.ts) or computed from the fleet dataset
 * (lib/mekong-catalog.ts via getFleetBenchmarks), so the short answer and the
 * detailed briefing further down the page always agree.
 */

import { getFleetBenchmarks } from "@/lib/entity-grounding"

export interface ShortAnswerEntry {
  question: string
  answer: string
}

const b = getFleetBenchmarks()
const usd = (n: number) => `US$${n.toLocaleString("en-US")}`

export const SHORT_ANSWERS: Record<string, ShortAnswerEntry> = {
  // ── Countries ──
  vietnam: {
    question: "What is a Mekong River cruise in Vietnam like?",
    answer: `Vietnam is where most Mekong cruises begin. ${b.deltaCount} small Delta boats and barges sail its canals year-round on 1–3 night trips, and ${b.lowerCount} larger ships start 7-night voyages to Cambodia here. Only Emerald Harmony docks in central Ho Chi Minh City; the others board about 2 hours away at My Tho or Cai Be.`,
  },
  cambodia: {
    question: "What does a Mekong River cruise in Cambodia include?",
    answer: `Cambodia is the northern half of the classic Saigon–Siem Reap voyage: the border at Kaam Samnor, Phnom Penh, Kampong Cham and Angkor Wat. Ships cross Tonlé Sap Lake to Siem Reap from August to mid-January; in the low-water months (February–July) guests finish with a 4.5–5.5 hour coach from Kampong Cham.`,
  },
  laos: {
    question: "Can you take a river cruise on the Mekong in Laos?",
    answer: `Yes, but not on the same ship as Vietnam and Cambodia: the Khone Phapheng falls block the river at the border. Laos has its own fleet of ${b.upperCount} small boutique ships (16–64 guests) sailing the Golden Triangle–Luang Prabang–Vientiane gorges, plus southern cruises from Pakse to the UNESCO temple of Vat Phou.`,
  },
  thailand: {
    question: "Can you start a Mekong River cruise in Thailand?",
    answer:
      "Yes. Chiang Saen, at the Golden Triangle where Thailand, Myanmar and Laos meet, is the western gateway for 3- to 10-night Upper Mekong voyages that sail down into Laos. It is about 65 km (75 minutes) from Chiang Rai airport.",
  },
  myanmar: {
    question: "Are there Mekong River cruises in Myanmar?",
    answer:
      "Myanmar borders about 265 km of the Upper Mekong near the Golden Triangle, but its main cruise river is the Irrawaddy. Shallow-draft ships sail 1,200+ km between Mandalay and Bagan, the UNESCO-listed plain of more than 2,000 brick temples.",
  },
  china: {
    question: "Can you cruise the Mekong in China?",
    answer:
      "In China the Mekong is called the Lancang. Nearly half of its 4,909 km length (about 2,130 km) runs through China, from the Tibetan Plateau down Yunnan's canyons to Xishuangbanna. It is mostly visited overland; multi-night luxury cruising begins downstream at the Golden Triangle and in Laos.",
  },

  // ── Itineraries ──
  "1-day": {
    question: "Is a one-day Mekong Delta tour from Saigon worth it?",
    answer:
      "It can be, if it is private. Leaving Ho Chi Minh City at 07:30, you reach Ben Tre or Cai Be in under 2 hours and spend 4–5 hours on a private wooden sampan in quiet coconut canals, back by 17:30. To see a floating market at dawn, stay at least one night.",
  },
  "2-days": {
    question: "Is a 2-day Mekong Delta cruise better than a day trip?",
    answer: `For most travellers, yes. Sleeping on the river (from about US$195–480 per person, twin share, on one of ${b.deltaCount} small Delta boats) puts you a short sampan ride from Cái Răng floating market at 6 am — instead of leaving Saigon at 3:30 am by road.`,
  },
  "mekong-delta": {
    question: "What does a 3–4 day Mekong Delta cruise include?",
    answer:
      "Three to four days take you beyond the day-trip zone to Sa Dec, Can Tho, Long Xuyen and Chau Doc near the Cambodian border. You sleep aboard a small shallow-draft boat and visit family orchards, brick kilns and pre-dawn wholesale floating markets.",
  },
  "small-ship": {
    question: "Why choose a small ship for a Mekong cruise?",
    answer: `Small ships (under 24 cabins, average ${b.avgGuests} guests across our ${b.totalShips}-ship fleet) draw only 0.9–1.3 m of water. They can moor beside pottery villages, enter narrow tributaries and sail the rocky gorges of Laos, where larger 80-passenger ships must anchor mid-stream.`,
  },
  "vietnam-cambodia": {
    question: "How much is a 7-night Mekong cruise from Saigon to Angkor Wat?",
    answer: `${b.lowerCount} ships sail this ~590 km route via Sa Dec, Phnom Penh and Kampong Cham to Siem Reap. Seven nights cost from ${usd(b.min7N)} to ${usd(b.max7N)}+ per person twin share; the median is ${usd(b.median7N)}. Sailing upstream (Saigon to Siem Reap) ends with Angkor, when you are rested.`,
  },
  "full-mekong-story": {
    question: "Can one trip cover the Mekong in Vietnam and Laos?",
    answer:
      "Yes, with one short flight. No ship can pass the Khone Phapheng falls, so the 10-day Full Mekong Story pairs a Mekong Delta cruise in Vietnam with a 90-minute flight to Luang Prabang (UNESCO, 1995) and the Upper Mekong gorges past the Pak Ou Caves.",
  },
  "rivers-of-indochina": {
    question: "What does the 15-day Rivers of Indochina journey cover?",
    answer:
      "Hanoi and Halong Bay, Hue and the Perfume River, a 3- or 7-night Lower Mekong cruise from the Delta to Angkor Wat (UNESCO, 1992), and finally Luang Prabang (UNESCO, 1995) in Laos — Vietnam, Cambodia and Laos in one journey.",
  },
  "private-charter": {
    question: "How much does it cost to charter a private Mekong boat?",
    answer:
      "Private charters start at about US$1,450 per night, all-inclusive, for a 2-cabin wooden Delta sampan (4 guests). At the top end you can take a whole luxury ship such as Aqua Mekong (20 suites) or The Jahan (26 cabins), with your own route, chef and timings.",
  },

  "best-time-to-travel": {
    question: "When is the best time for a Mekong River cruise?",
    answer:
      "November to February is the coolest and driest (22–30°C). If you want to sail all the way to Siem Reap, go between August and mid-January, when Tonlé Sap is deep enough. From about February to July, ships stop at Kampong Cham or Phnom Penh and you finish by a 4.5–5.5 hour coach.",
  },

  // ── Trust & planning ──
  discover: {
    question: "Where can you cruise on the Mekong River?",
    answer:
      "The Mekong runs 4,909 km through six countries, and cruising falls into three regions: the canals and orchards of Vietnam's Delta, Cambodia's route from Phnom Penh to Angkor, and the limestone gorges of Laos. Each has its own ships, because waterfalls at the Cambodia–Laos border stop through-navigation.",
  },
  "about-us": {
    question: "Who is Mekong River Cruise, and is it a licensed company?",
    answer:
      "Mekong River Cruise is a Mekong specialist in Ho Chi Minh City, part of My Way Luxury Travel LLC (New York DOS ID 7926729). It holds Vietnam National Authority of Tourism international tour operator licence 79-0743/2017 and is rated 4.9 out of 5 on Tripadvisor.",
  },
  "our-specialists": {
    question: "Who will plan my Mekong cruise?",
    answer:
      "One of four specialists who live on the river: Emily Nguyen (Can Tho & Saigon, 11 years), Tom Harley (Siem Reap, 9 years), Mai Sophea (Phnom Penh & Tonlé Sap, 7 years) or Sokha Deth (Khmer historian, 15 years). No call centre.",
  },
  sustainability: {
    question: "How sustainable is a Mekong River cruise?",
    answer:
      "We favour ships that filter wastewater and have removed single-use plastics from cabins (about 85% of the ships we index), and excursions that pay artisan families directly. Propulsion is still the weak point: shallow-draft hybrid hulls are in development, not yet in service.",
  },
  "plan-your-journey": {
    question: "How do I get a quote for a Mekong cruise?",
    answer: `Send your travel month, preferred route and party size — no phone number needed. Within 24 hours a specialist in Ho Chi Minh City replies with deck plans, exact twin-share fares across up to ${b.totalShips} ships, and whether low-water coach transfers or elevators affect your dates.`,
  },
  "review-my-itinerary": {
    question: "What mistakes are common in Mekong cruise itineraries?",
    answer: `Three, mostly: forgetting that Tonlé Sap drops below 1.2 m from about February to July (so many ships end by coach); assuming there is an elevator (${b.totalShips - b.elevatorCount} of ${b.totalShips} ships have none); and missing the ~2-hour coach to My Tho, since only 1 of ${b.lowerCount} Lower Mekong ships docks in central Saigon.`,
  },
  cruises: {
    question: "How many Mekong cruise ships are there, and what do they cost?",
    answer: `We compare ${b.totalShips} ships: ${b.lowerCount} on the Vietnam–Cambodia route, ${b.deltaCount} in the Mekong Delta and ${b.upperCount} in Laos. Seven nights on the Lower Mekong cost from ${usd(b.min7N)} to ${usd(b.max7N)}+ per person twin share (median ${usd(b.median7N)}). Only ${b.elevatorCount} ships have a passenger elevator.`,
  },
}
