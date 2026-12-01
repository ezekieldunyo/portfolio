// Key words in the About text that are shown in bold with a small icon after them.
// The idea comes from Miraya van Diepen's About page, where words like "Sweden" or "code"
// have a little emoji or icon beside them. It makes a long story easy to skim.
//
// The words must match the About text in src/data/site.js exactly (capital letters included).
// Only the first time each word appears gets highlighted, so the text doesn't get busy.
// Brand logos come from "simple-icons", plain outline icons from "lucide-react" (see skillIcons.js).
import {
  siTryhackme, siCodecademy, siYoutube, siW3schools, siReact, siDocker, siLaravel,
} from 'simple-icons'
import { GraduationCap, ShieldCheck, Users } from 'lucide-react'

export const aboutHighlights = {
  IPMC: { outline: GraduationCap },
  'cyber security': { outline: ShieldCheck },
  TryHackMe: { brand: siTryhackme },
  Codecademy: { brand: siCodecademy },
  YouTube: { brand: siYoutube },
  W3Schools: { brand: siW3schools },
  React: { brand: siReact },
  'social network': { outline: Users },
  Laravel: { brand: siLaravel },
  Docker: { brand: siDocker },
}

// People in the About text whose YouTube channels Ezekiel learnt from. The first time each
// name appears, it links to their channel (checked 1 December 2026).
// The "'s" is part of the link text, so the link's arrow comes after it, not in the middle.
export const aboutLinks = {
  'Iman Musa': 'https://www.youtube.com/@imanwmusa',
  "Bro Code's": 'https://www.youtube.com/@BroCodez',
  "Miraya van Diepen's": 'https://www.youtube.com/@mirayavandiepen',
}
