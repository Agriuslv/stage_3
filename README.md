# English – mācību platforma (Stage 3, Stage 4)

Angļu valodas mācību lietotne, kas balstīta uz mācību materiāliem. Tā darbojas pārlūkā un iPhone tālrunī (to var pievienot sākuma ekrānam kā lietotni, un tā darbojas arī bez interneta).

## Līmeņi

Sākuma ekrānā izvēlas līmeni: **Stage 3**, **Stage 4** vai **Stage 5** (Stage 5 – “Izstrādes stadija”). Katram līmenim progress un statistika tiek glabāti atsevišķi.

## Sadaļas

| Sadaļa | Stage 3 | Stage 4 |
|---|---|---|
| **Vārdiņi** (Vocabulary) | ✅ | ✅ |
| **Runāšana** (Speaking) | ✅ | ✅ |
| **Statistika** | ✅ | ✅ |
| **Eksāmens** (Test) | ✅ | ⏳ |
| **Gramatika** (Grammar) | ✅ | ✅ (kopīga) |
| **Diktāti** (Dictations) | ⏳ Nākamais etaps |
| **Uzdevumi** (Exercises) | ⏳ Nākamais etaps |

### Vārdiņi

1. Vārdu sarakstā izvēlies vārdu, piemēram, **push**. Tiek parādīts vārda skaidrojums angļu valodā, piemērs un izruna (🔊).
2. Nospied **“I know this word”**. Tiek uzdoti šī vārda jautājumi no mācību materiāla, un no 4 variantiem jāizvēlas pareizais.
3. Ir divi režīmi:
   - **Jautājums → atbilde**: dots jautājums, jāizvēlas pareizā atbilde;
   - **Atbilde → jautājums**: dota atbilde, jāizvēlas pareizais jautājums.
4. Ja atbilde ir nepareiza, tiek parādīts **skaidrojums angļu valodā** (pareizā atbilde, vārda nozīme un kāpēc izvēlētais variants neder). Tas pats jautājums tiek uzdots **vēlreiz** pēc dažiem citiem jautājumiem.
5. Progress (%) tiek rādīts katram vārdam un kopā. Kļūdas paliek sadaļā **“Atkārtot kļūdas”**, līdz uz tām atbildēsi pareizi.

### Runāšana

1. Tiek parādīts jautājums no grāmatas (🔊 – to var noklausīties).
2. Nospied **🎤** un atbildi angliski ar pilnu teikumu, tad nospied vēlreiz (vai vienkārši apklusti).
3. Atbilde tiek salīdzināta ar grāmatas atbildi (arī ar alternatīvām “or:”). Salīdzinot netiek ņemti vērā lielie burti, pieturzīmes un saīsinājumi (*I’m = I am*, *don’t = do not*), skaitļi (*six = 6*) un viena neliela atpazīšanas kļūda garākos teikumos. Vieta “...” grāmatas atbildē nozīmē tavus vārdus.
4. Ja atbilde nav pareiza, tiek parādīts skaidrojums angliski: pareizā atbilde, salīdzinājums pa vārdiem (trūkstošie un liekie vārdi) un padoms. Jautājums tiek uzdots vēlreiz.
5. Ja runas atpazīšana kļūdījās, poga **“Mana atbilde bija pareiza”** ieskaita atbildi.

Runas atpazīšana izmanto iPhone (Siri) diktēšanu: jābūt ieslēgtai **Iestatījumi → Vispārīgi → Tastatūra → Iespējot diktēšanu** un interneta savienojumam. Ja mikrofons nav pieejams (piemēram, dažās iOS versijās sākuma ekrāna lietotnē), atbildi var ierakstīt vai diktēt ar tastatūras 🎤 pogu.

Salīdzināšanas testi: `node tools/test_match.js`.

### Eksāmens (Stage 3)

Veidots pēc skolotāja testa *stage3_test_students.docx* – 6 uzdevumi, kopā 100 punkti:

| Uzdevums | Punkti | Kā notiek |
|---|---|---|
| 1. Yes/No | 25 | 25 nejauši jautājumi no grāmatas tiek nolasīti (🔊), jāizvēlas Yes/No. +1 pareizi, −1 nepareizi, 0 – izlaists. Tekstu var parādīt. |
| 2. Dictation | 15 | Nejaušs diktāts (Nr. 14–22) teikumu pa teikumam. 15 − kļūdu skaits. |
| 3. Full answers | 30 | 15 jautājumi, atbilde ar pilnu teikumu (ierakstot vai 🎤). Pareizi – 2 p., gandrīz – 1 p. |
| 4. Vocabulary | 10 | Vārds no saraksta jāieliek teikumā. |
| 5. Grammar | 10 | Vārds no saraksta jāieliek teikumā. |
| 6. What’s wrong? | 10 | Teikumā jāizlabo kļūda. |

Var kārtot visu testu vai trenēt vienu uzdevumu. Pēc testa – punktu tabula un kļūdu pārskats ar skaidrojumiem angliski; rezultātu vēsture tiek saglabāta. Iesākto testu var turpināt vēlāk. Wordā nebija atbilžu, tāpēc atbilžu atslēga (`data/exam3.js`) sastādīta pēc grāmatas – to var labot.

### Gramatika

Kopīga visiem līmeņiem. Pirmā tēma – **AT, ON, IN** (prievārdi laikam un vietai):

- Noteikumi ar piramīdu: **AT** – precīzs laiks / konkrēta vieta, **ON** – diena, datums / iela, stāvs, **IN** – mēnesis, gads, gadalaiks / pilsēta, valsts, kontinents. Katram noteikumam piemēri ar izrunu (🔊).
- 37 teikumi, kuros jāizvēlas at, on vai in. Nepareizas atbildes gadījumā – skaidrojums angliski: pareizais teikums, noteikums un kāpēc izvēlētais prievārds neder. Teikums tiek uzdots vēlreiz, kļūdas paliek pogā “Atkārtot kļūdas”.

Jaunas tēmas pievieno failā `data/grammar.js`.

### Statistika

- **Šodien**: mācībām pavadītais laiks, apgūtie vārdi, atbilžu skaits un pareizo atbilžu %.
- **Kopā apgūti** vārdi (Stage 3 – 257, Stage 4 – 231) un **dienas pēc kārtas**, kurās esi mācījies.
- Grafiki par pēdējām 14 dienām: **laiks dienā** (minūtes) un **apgūtie vārdi dienā**. Uzspiežot uz stabiņa, redzama precīza vērtība.
- Tabula ar visām mācību dienām.

Laiks tiek skaitīts tikai tad, kad lietotne ir atvērta ekrānā un tu tajā darbojies (pēc 90 sekunžu neaktivitātes skaitīšana apstājas). Vārds skaitās apgūts, kad uz visiem tā jautājumiem vienā no režīmiem pēdējā reize atbildēta pareizi. Dati tiek glabāti tikai tavā ierīcē.

## Saturs un tā atjaunošana

Vārdi, jautājumi un atbildes ir automātiski nolasīti no PDF:

- **Stage 3 student.pdf** → `data/stage3.js`: 141 kartīte, 257 vārdi, 995 jautājumi ar atbildēm.
- **Stage 4 student.pdf** → `data/stage4.js`: 129 kartītes, 231 vārds, 981 jautājums ar atbildēm. (Stage 4 PDF repozitorijā netiek glabāts.)

- `tools/parse_pdf.py` nolasa PDF (vārdus, jautājumus un atbildes, kā arī alternatīvās atbildes “or:”).
- `tools/glossary.py` (Stage 3) un `tools/glossary4.py` (Stage 4) satur katra vārda skaidrojumu angļu valodā un tulkojumu latviski. To var labot.
- `tools/build_vocab.py` apvieno abus un izveido `data/stageN.js`.

Pēc izmaiņām palaid:

```bash
pip install pdfplumber
python3 tools/build_vocab.py 3 "Stage 3 student.pdf"
python3 tools/build_vocab.py 4 "Stage 4 student.pdf"
```

Diktāti (lpp. 208–) un uzdevumi no tā paša PDF tiks izmantoti nākamajos etapos.

## Lietošana iPhone tālrunī

1. GitHub repozitorijā atver **Settings → Pages**.
2. Laukā *Source* izvēlies **Deploy from a branch**, tad zaru `main` un mapi `/ (root)`, un nospied **Save**.
3. Pēc 1–2 minūtēm lietotne būs pieejama adresē `https://agriuslv.github.io/stage_3/`.
4. Atver šo adresi iPhone pārlūkā **Safari**, nospied **Kopīgot** (Share) un izvēlies **Pievienot sākuma ekrānam** (Add to Home Screen).

> Kad maini failus, palielini `VERSION` vērtību failā `sw.js`, lai iPhone ielādētu jauno versiju.

## Tehniski

Tīrs HTML, CSS un JavaScript bez instalējamām atkarībām. Lokāli to var palaist ar `python3 -m http.server` un atvērt adresi `http://localhost:8000`.
