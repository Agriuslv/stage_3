/* Gramatika – tēmas ar skaidrojumu un vingrinājumiem. Vienāda visiem līmeņiem.
 * Katrs vingrinājums: s – teikums ar ___, a – pareizā atbilde, r – noteikums (rules[].id), why – skaidrojums angliski. */
window.GRAMMAR = {
  topics: [
    {
      id: "at-on-in",
      title: "AT, ON, IN",
      sub: "Prievārdi laikam un vietai",
      options: ["at", "on", "in"],
      intro: "Think of a pyramid: AT is the small, exact point at the top, ON is the middle, IN is the big, general area at the bottom.",
      lv: "Iedomājies piramīdu: AT – mazs, precīzs punkts (augšā), ON – vidējs (diena, iela, stāvs), IN – liels, vispārīgs laiks vai vieta (apakšā).",
      pyramid: [
        { word: "at", time: "exact time: at 5:00, at midnight", place: "specific place: at the café, at home" },
        { word: "on", time: "day / date: on Monday, on my birthday", place: "street, floor: on Main Street, on the 15th floor" },
        { word: "in", time: "month, year, season: in May, in 2028, in winter", place: "city, country, continent: in Rīga, in Europe" }
      ],
      rules: [
        { id: "at-time", word: "at", kind: "Time", title: "Exact time",
          text: "Use AT for an exact time and for some fixed expressions.",
          ex: ["at 5 o’clock", "at 7:30", "at midnight", "at noon", "at night", "at the moment", "at the weekend (UK)"] },
        { id: "on-time", word: "on", kind: "Time", title: "Days and dates",
          text: "Use ON for days of the week, dates and special days.",
          ex: ["on Monday", "on Friday morning", "on 15 May", "on my birthday", "on Christmas Day", "on the weekend (US)"] },
        { id: "in-time", word: "in", kind: "Time", title: "Months, years, seasons, longer periods",
          text: "Use IN for months, years, seasons, centuries and parts of the day.",
          ex: ["in May", "in 2028", "in (the) winter", "in the 21st century", "in the morning", "in the evening", "in 2 hours (= after 2 hours)"] },
        { id: "at-place", word: "at", kind: "Place", title: "A specific place or point",
          text: "Use AT for a specific place, a point, or an address with a house number.",
          ex: ["at the café", "at home", "at work", "at school", "at the bus stop", "at the door", "at 125 Park Street"] },
        { id: "on-place", word: "on", kind: "Place", title: "Streets, floors, surfaces, transport",
          text: "Use ON for a street (without a number), a floor, a surface, and for buses, trains and planes.",
          ex: ["on Atlantic Avenue", "on the 15th floor", "on the table", "on the wall", "on the bus", "on the train"] },
        { id: "in-place", word: "in", kind: "Place", title: "Inside an area: city, country, continent, room",
          text: "Use IN for cities, countries, continents and for being inside a space.",
          ex: ["in Rīga", "in Latvia", "in Europe", "in the room", "in the car", "in the park", "in the picture"] }
      ],
      items: [
        { s: "The lesson starts ___ 6 o’clock.", a: "at", r: "at-time", why: "6 o’clock is an exact time → AT." },
        { s: "I always go to bed ___ midnight.", a: "at", r: "at-time", why: "Midnight is an exact point in time → AT (at midnight, at noon)." },
        { s: "My train leaves ___ 7:45.", a: "at", r: "at-time", why: "7:45 is an exact clock time → AT." },
        { s: "I don’t like walking alone ___ night.", a: "at", r: "at-time", why: "‘At night’ is a fixed expression (but: in the morning, in the evening)." },
        { s: "She’s busy ___ the moment.", a: "at", r: "at-time", why: "‘At the moment’ (= now) is a fixed expression with AT." },
        { s: "We have lunch ___ noon.", a: "at", r: "at-time", why: "Noon (12:00) is an exact time → AT." },
        { s: "I’ll see you ___ Monday.", a: "on", r: "on-time", why: "Days of the week take ON: on Monday, on Tuesday." },
        { s: "We’re having a party ___ my birthday.", a: "on", r: "on-time", why: "A special day takes ON: on my birthday, on Christmas Day." },
        { s: "The shop is closed ___ Sundays.", a: "on", r: "on-time", why: "Days of the week (also plural, for habits) take ON: on Sundays." },
        { s: "Their wedding is ___ 15 June.", a: "on", r: "on-time", why: "A date (day + month) takes ON. Only the month alone takes IN (in June)." },
        { s: "I usually go swimming ___ Friday evening.", a: "on", r: "on-time", why: "Day + part of the day: ON Friday evening (but: in the evening)." },
        { s: "Latvia celebrates its Independence Day ___ 18 November.", a: "on", r: "on-time", why: "A date → ON (on 18 November)." },
        { s: "I was born ___ 1998.", a: "in", r: "in-time", why: "Years take IN: in 1998, in 2028." },
        { s: "We often go to the sea ___ July.", a: "in", r: "in-time", why: "Months take IN: in July. (A date takes ON: on 5 July.)" },
        { s: "It snows a lot ___ winter.", a: "in", r: "in-time", why: "Seasons take IN: in winter, in the summer." },
        { s: "I drink coffee ___ the morning.", a: "in", r: "in-time", why: "Parts of the day take IN: in the morning, in the afternoon, in the evening (but: at night)." },
        { s: "People will live on Mars ___ the 22nd century.", a: "in", r: "in-time", why: "Centuries and long periods take IN." },
        { s: "The film starts ___ ten minutes.", a: "in", r: "in-time", why: "IN + a period of time = after that time from now: in ten minutes." },
        { s: "Let’s meet ___ the café.", a: "at", r: "at-place", why: "A specific place where something happens → AT: at the café, at the cinema." },
        { s: "Is your mother ___ home now?", a: "at", r: "at-place", why: "Fixed expressions: at home, at work, at school (no ‘the’)." },
        { s: "I’ll wait for you ___ the bus stop.", a: "at", r: "at-place", why: "A point or meeting place → AT: at the bus stop, at the door." },
        { s: "My sister works ___ the hospital.", a: "at", r: "at-place", why: "A specific place (building/institution) where you do something → AT." },
        { s: "They live ___ 25 Brīvības Street.", a: "at", r: "at-place", why: "A full address with a house number → AT (but a street without a number → ON)." },
        { s: "Somebody is ___ the door.", a: "at", r: "at-place", why: "A point → AT: at the door, at the window, at the end of the street." },
        { s: "Our office is ___ the 15th floor.", a: "on", r: "on-place", why: "Floors take ON: on the 15th floor, on the ground floor." },
        { s: "There’s a nice restaurant ___ Atlantic Avenue.", a: "on", r: "on-place", why: "A street name without a house number → ON (US). With a number → AT." },
        { s: "Your keys are ___ the table.", a: "on", r: "on-place", why: "On a surface → ON: on the table, on the floor." },
        { s: "There’s a picture ___ the wall.", a: "on", r: "on-place", why: "Touching a surface → ON the wall." },
        { s: "I read a book ___ the bus.", a: "on", r: "on-place", why: "Public transport you can walk in takes ON: on the bus, on the train, on a plane (but: in a car)." },
        { s: "He lives ___ the second floor.", a: "on", r: "on-place", why: "Floors → ON." },
        { s: "My cousin lives ___ London.", a: "in", r: "in-place", why: "Cities take IN: in London, in Rīga." },
        { s: "Spain is ___ Europe.", a: "in", r: "in-place", why: "Continents take IN: in Europe, in Asia." },
        { s: "Many people ___ Latvia speak Russian.", a: "in", r: "in-place", why: "Countries take IN: in Latvia, in Germany." },
        { s: "The children are playing ___ the park.", a: "in", r: "in-place", why: "Inside an area → IN: in the park, in the garden." },
        { s: "There are 20 students ___ this room.", a: "in", r: "in-place", why: "Inside a space → IN: in the room, in the box." },
        { s: "We talked ___ the car.", a: "in", r: "in-place", why: "A car is a small closed space → IN the car (but: on the bus)." },
        { s: "Who is the woman ___ the picture?", a: "in", r: "in-place", why: "Fixed expression: in the picture, in the photo." }
      ]
    }
  ]
};
