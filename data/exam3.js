/* Stage 3 eksāmens – pēc "stage3_test_students.docx" (6 uzdevumi, 100 punkti).
 * Atbilžu atslēgas un skaidrojumi sastādīti pēc Stage 3 mācību materiāla.
 * 1. uzdevuma jautājumi (Yes/No) tiek ņemti no grāmatas (data/stage3.js), diktāti – no grāmatas beigām. */
window.EXAMS = window.EXAMS || {};
window.EXAMS["3"] = {
  title: "Stage 3 – Test",
  tasks: [
    {
      id: "yesno", title: "Yes/No", points: 25, count: 25,
      instruction: "Choose the correct answer to the question the teacher is reading. You get +1 p. for a correct answer, −1 p. for an incorrect answer and 0 p. for no answer.",
      lv: "Noklausies jautājumu (🔊) un izvēlies Yes vai No. Pareizi +1, nepareizi −1, bez atbildes 0."
    },
    {
      id: "dictation", title: "Dictation", points: 15,
      instruction: "Listen and write the sentences.",
      lv: "Noklausies katru teikumu (🔊) un uzraksti to. Katra kļūda (nepareizs, trūkstošs vai lieks vārds) −1 punkts no 15.",
      texts: {
        14: "She doesn’t meet many people at work. I would like to spend more time with my family. Do you work in an office? I’ll try to continue after they leave. I don’t think that guy is tall enough to be our teacher. You can create art and music on the Internet.",
        15: "I’m against another war. She’s waiting for us across the street in front of the door. Perhaps I’ll be able to send you an e-mail or a text message. We need to learn, but it isn’t easy. They’re building their own house. I always listen to everything the teacher says.",
        16: "My children will finish high school before they start going to college. She looks like the girl from the movie. They might provide that service there. If you follow all the road signs, you can go where you need. I don’t let my kids watch TV shows at night.",
        17: "The education system has to change. If I want to be healthy, I should do more sports. The only person who always talks to others is the teacher. I’ll call you within two hours. Everyone else has a lot of great business ideas. There are some differences between them.",
        18: "We have a very good relationship with the police officer. Where did you live ten years ago? I didn’t explain anything to my husband. There are single and double rooms in most hotels. She suggested a price to her brother. They opened the hospital and the church last year.",
        19: "I like winter sports more than summer sports. Whose wife was at the event? I agree with them. I would like to get up earlier. My baby takes bigger steps now. You can see more starts in the south. I speak five foreign languages. It isn’t too difficult.",
        20: "I’ll go to bed later in the future. We live in the twenty-first century. I have never picked up things from the street. I haven’t learned a billion foreign words yet. I haven’t started reading page three hundred and sixty-eight yet. She has worked here since nineteen ninety-four.",
        21: "The lesson has already started. The author of that book is their old professor. I can’t throw the ball far enough. You have to use your current opportunities. My daughter focused on her career after college. The quality of those cars has to be higher if you want to make money.",
        22: "The student dropped a cup on the floor. I usually plan everything. We expect you to be here next week. This summer is likely to be less hot than the last one. Fifteen per cent of the population of this area are against higher taxes. We require you to carry the patient’s bag."
      }
    },
    {
      id: "full", title: "Full answers", points: 30, per: 2,
      instruction: "Answer with full sentences. Example: Where are you from? – Latvia. ✗   Where are you from? – I’m from Latvia. ✓",
      lv: "Atbildi ar pilnu teikumu (ieraksti vai nospied 🎤). Pilna, pareiza atbilde – 2 p., gandrīz pareiza – 1 p. “…” paraugā nozīmē tavus vārdus.",
      items: [
        { q: "Do you have your own English book?", a: ["Yes, I have my own English book.", "No, I don’t have my own English book."] },
        { q: "What time do our lessons usually finish?", a: ["Our lessons usually finish at …", "Our lessons usually finish at … o’clock."] },
        { q: "Have you watched the news on TV today?", a: ["Yes, I’ve watched the news on TV today.", "No, I haven’t watched the news on TV today."] },
        { q: "Did you watch the news on TV last week?", a: ["Yes, I watched the news on TV last week.", "No, I didn’t watch the news on TV last week."] },
        { q: "Do you believe Santa Claus is real?", a: ["No, I don’t believe Santa Claus is real.", "Yes, I believe Santa Claus is real."] },
        { q: "Where did you live 1 year ago?", a: ["I lived in … 1 year ago.", "1 year ago I lived in …"] },
        { q: "When did you start living in this town?", a: ["I started living in this town in …", "I started living in this town … ago."] },
        { q: "Where do you suggest people go if they want to eat?", a: ["I suggest people go to … if they want to eat.", "I suggest they go to … if they want to eat."] },
        { q: "Whose pen are you writing with?", a: ["I’m writing with my pen.", "I’m writing with my own pen.", "I’m writing with … pen."] },
        { q: "Which is the best music event in Latvia?", a: ["The best music event in Latvia is …", "I think the best music event in Latvia is …"] },
        { q: "Who gets up the earliest in your family?", a: ["… gets up the earliest in my family.", "I get up the earliest in my family."] },
        { q: "Have you ever wanted to become a teacher?", a: ["Yes, I’ve wanted to become a teacher.", "No, I’ve never wanted to become a teacher.", "No, I haven’t ever wanted to become a teacher."] },
        { q: "Have you stayed in this room since 5 a.m.?", a: ["No, I haven’t stayed in this room since 5 a.m."] },
        { q: "Do you think it’s more difficult to be an artist or a doctor?", a: ["I think it’s more difficult to be a doctor.", "I think it’s more difficult to be an artist."] },
        { q: "Can everybody in this room speak English?", a: ["Yes, everybody in this room can speak English.", "No, not everybody in this room can speak English."] }
      ]
    },
    {
      id: "vocab", title: "Vocabulary", points: 10,
      instruction: "Use these words in the correct sentences.",
      lv: "Ieliec katru vārdu pareizajā teikumā (katru vārdu vienu reizi).",
      bank: ["even", "better", "done", "make", "have to", "might", "whether", "within", "I’d", "everyone"],
      items: [
        { s: "We should try to make the event ___ next year.", a: "better", why: "“Make something better” = improve it. ‘Better’ is the comparative of ‘good’." },
        { s: "I’m not sure, but she ___ call you back in 1 hour.", a: "might", why: "‘Might’ + base verb shows something is possible but not certain (“I’m not sure”)." },
        { s: "They don’t ___ pay for education in Germany.", a: "have to", why: "“Don’t have to” = it is not necessary. After ‘don’t’ we need a verb: don’t have to pay." },
        { s: "I don’t know ___ her name is Mary or Jane.", a: "whether", why: "‘Whether’ = if, used when there are two possibilities (Mary or Jane)." },
        { s: "Do you ___ an effort to remember all the English words?", a: "make", why: "The fixed phrase is “make an effort” (not ‘do an effort’)." },
        { s: "We have never ___ anything that is against the law.", a: "done", why: "Present Perfect: have + past participle. do – did – done → “We have never done…”." },
        { s: "James wants to learn 3 foreign languages ___ 10 years.", a: "within", why: "‘Within 10 years’ = during the next 10 years, not later than that." },
        { s: "Mr Smith doesn’t make a lot of money, ___ though he’s a college professor.", a: "even", why: "“Even though” = although; it shows a surprising contrast." },
        { s: "___ like to plant some trees in front of our house.", a: "I’d", why: "“I’d like” = I would like – a polite way to say what you want." },
        { s: "Do you know ___ here?", a: "everyone", why: "‘Everyone’ = all the people (Do you know all the people here?)." }
      ]
    },
    {
      id: "grammar", title: "Grammar", points: 10,
      instruction: "Use these words in the correct sentences.",
      lv: "Ieliec katru vārdu pareizajā teikumā (katru vārdu vienu reizi).",
      bank: ["did", "live", "lived", "have", "herself", "bigger", "hasn’t", "no", "watching", "anyone"],
      items: [
        { s: "My brother and sister still ___ with our parents.", a: "live", why: "Present Simple with ‘still’ (= now, too). ‘My brother and sister’ = they → they live." },
        { s: "We have ___ near the hospital since 2002.", a: "lived", why: "Present Perfect: have + past participle (lived); ‘since 2002’ = from 2002 until now." },
        { s: "___ you ever waited in line at the bank?", a: "have", why: "Present Perfect question with ‘ever’: Have you ever + past participle (waited)?" },
        { s: "He tells me he ___ received your money yet.", a: "hasn’t", why: "Negative Present Perfect with ‘yet’: he hasn’t (has not) received… yet." },
        { s: "There are ___ kids here – they’re all in the other room.", a: "no", why: "‘No’ = not any: There are no kids = There aren’t any kids." },
        { s: "I don’t think ___ television is good for your health.", a: "watching", why: "An -ing form can be the subject of a sentence: Watching television is…" },
        { s: "___ that man tell you the price of the hotel room?", a: "did", why: "Past Simple question: Did + subject + base verb (tell)." },
        { s: "I’ll give you a ___ piece of paper if you need to write more.", a: "bigger", why: "Comparative of ‘big’: big – bigger – the biggest. A bigger piece = more space to write." },
        { s: "Do you know ___ who supports that party?", a: "anyone", why: "In questions we use ‘anyone’ (any person)." },
        { s: "You don’t have to help her – she can do it ___.", a: "herself", why: "Reflexive pronoun: she does it herself = without help." }
      ]
    },
    {
      id: "wrong", title: "What’s wrong?", points: 10,
      instruction: "Correct one thing in each sentence.",
      lv: "Katrā teikumā ir viena kļūda. Izlabo teikumu un uzraksti to pareizi.",
      items: [
        { s: "You shouldn’t to throw away those products.", a: ["You shouldn’t throw away those products.", "You shouldn’t throw those products away."], why: "After ‘should / shouldn’t’ we use the base verb without ‘to’: shouldn’t throw." },
        { s: "They always do decisions together as a couple.", a: ["They always make decisions together as a couple."], why: "We say “make a decision”, not ‘do a decision’." },
        { s: "The old church is in north of the town.", a: ["The old church is in the north of the town."], why: "Directions need ‘the’: in the north of…, in the west of…" },
        { s: "He’s a artist but he’s doing military service at the moment.", a: ["He’s an artist but he’s doing military service at the moment.", "He’s an artist, but he’s doing military service at the moment."], why: "Before a vowel sound we use ‘an’: an artist." },
        { s: "Mary has worked in the drug business since 20 years", a: ["Mary has worked in the drug business for 20 years.", "Mary has worked in the drug business for 20 years"], why: "‘For’ + a period of time (for 20 years); ‘since’ + a point in time (since 2005)." },
        { s: "Our new teacher’s voice is very clearly.", a: ["Our new teacher’s voice is very clear."], why: "After ‘be’ we need an adjective (clear), not an adverb (clearly)." },
        { s: "He five years ago was your patient.", a: ["He was your patient five years ago.", "Five years ago he was your patient."], why: "Word order: subject + verb + …; the time expression goes at the end (or at the beginning)." },
        { s: "Would you like some coffee? – Yes, thank you!", a: ["Would you like some coffee? – Yes, please!", "Would you like some coffee? Yes, please!", "Yes, please!"], why: "To accept an offer we say “Yes, please.” (“No, thank you.” is used to say no.)" },
        { s: "I like all cats, especially animals.", a: ["I like all animals, especially cats."], why: "‘Especially’ comes before the more specific thing: all animals → especially cats." },
        { s: "I hope the all people will have the right to get a free education in the future.", a: ["I hope all people will have the right to get a free education in the future.", "I hope all the people will have the right to get a free education in the future."], why: "We say “all people” (no ‘the’ before ‘all’)." }
      ]
    }
  ]
};
