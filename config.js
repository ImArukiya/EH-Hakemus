// =================================================================
//  config.js  –  Hakemusportaali
//
//  Tämä on AINOA tiedosto jota sinun tarvitsee muokata.
//  Ei ohjelmointitaitoja tarvita.
//
//  MUISTISÄÄNTÖJÄ:
//    • Älä poista pisteitä { } [ ] tai sulkuja.
//    • Teksti kirjoitetaan aina lainausmerkkeihin:  "näin"
//    • Numerot ilman lainausmerkkejä:               42
//    • true = kyllä/käytössä,  false = ei/pois päältä
// =================================================================


// -----------------------------------------------------------------
//  OSA 1 – PORTAALIN PERUSTIEDOT
//  Nämä näkyvät sivulla, selainvälilehdessä ja Discord-viesteissä.
// -----------------------------------------------------------------
var PORTAL = {

  // Yksikön tai organisaation nimi (näkyy logon alla sivupalkissa)
  unitName: "ASTRAL",

  // Sivu-välilehden otsikko selaimessa
  pageTitle: "HUS ASTRAL Rekrytointi",

  // Teksti yhteenvetosivun vahvistusruudussa ennen lähetystä
  consentText: "Vahvistan, että antamani tiedot ovat totuudenmukaisia ja että noudatan palvelimen sääntöjä sekä HUS:n toimintaohjeita.",

  // Teksti onnistuneen lähetyksen jälkeen
  successMessage: "Rekrytointitiimi käsittelee sen ja ottaa yhteyttä Discordissa.",

  // Logo-tiedoston nimi (laita logo samaan kansioon kuin index.html)
  // Tuetut tiedostotyypit: .png  .svg  .webp  .jpg
  logoFile: "assets/Logo.png",

};


// -----------------------------------------------------------------
//  OSA 2 – TEKNISET ASETUKSET
// -----------------------------------------------------------------
var SETTINGS = {

  // Hakijan vähimmäisikä vuosina
  minimumAge: 16,

  // Discord-webhook-osoite minne hakemukset lähetetään.
  // Jätä tyhjäksi ("") jos haluat testata lomaketta lähettämättä mitään.
  discordWebhook: "https://discord.com/api/webhooks/1581640175916945531/-E1_4U5U2Sz6pEkXXG6qnwrzHXbx9DiEh8Z6oX8pCGroaYqBNMrGUf378VsGS3u_eQOR",

  // Discord-webhook-viestien lähettäjänimi
  discordUsername: "HUS Rekrytointi",

  // URL josta Discord hakee thumbnail-kuvan yhteenvetoviestiin.
  // Voi olla sama kuin logoFile jos logo on verkossa, muuten jätä tyhjäksi ("").
  discordThumbnailUrl: "https://www.hus.fi/themes/custom/hus_emulsify/images/fallback-images/default.png",

  // Emoji tai teksti Discord-yhteenvetoviestin otsikossa
  discordEmoji: "📋",

  // -----------------------------------------------------------------
  //  HOSTING – ILMAINEN JULKAISU VERKOSSA
  //
  //  Suosittelemme Cloudflare Pages -palvelua:
  //  → https://pages.cloudflare.com
  //
  //  Ohjeet lyhyesti:
  //    1. Luo ilmainen tili osoitteessa https://pages.cloudflare.com
  //    2. Klikkaa "Create a project" → "Direct Upload"
  //    3. Lataa kaikki tiedostot kansiostasi (index.html, config.js, logo…)
  //    4. Cloudflare antaa sivulle osoitteen, esim. hakemus.pages.dev
  //
  //  Sivun voi päivittää koska tahansa lataamalla tiedostot uudelleen.
  // -----------------------------------------------------------------

  // LUE YLEMPI
  // LUE YLEMPI
  // LUE YLEMPI
  // LUE YLEMPI
  // LUE YLEMPI

  // -----------------------------------------------------------------
  //  TEKOÄLYTARKISTUS – GROQ API -AVAIN
  //
  //  Tekoälytarkistus tunnistaa automaattisesti tekoälykirjoitetut
  //  hakemukset. Tulos näkyy vain Discord-viestissä rekrytoijille.
  //
  //  ⚠️  ÄLÄ kirjoita avainta tähän tiedostoon – se päätyy kaikkien
  //      nähtäville sivun lähdekoodissa.
  //
  //  Lisää avain turvallisesti näin (Cloudflare Pages):
  //    1. Mene Cloudflare-hallintapaneeliin → oma sivustosi
  //    2. Klikkaa "Settings" → "Environment variables"
  //    3. Klikkaa "Add variable"
  //    4. Nimi:  GROQ_API_KEY
  //       Arvo:  liitä avaimesi tähän  (luo avain: https://console.groq.com)
  //    5. Klikkaa "Encrypt" jotta arvo piilotetaan
  //    6. Tallenna ja julkaise sivu uudelleen
  //
  //  Jos et käytä Cloudflare Pagesia tai et halua tarkistusta,
  //  jätä alla oleva rivi tyhjäksi ("").
  // -----------------------------------------------------------------

};


// -----------------------------------------------------------------
//  OSA 3 – OSIOT JA KYSYMYKSET
//
//  Jokainen osio (section) sisältää:
//    title       – osion otsikko sivupalkissa ja sivun yläosassa
//    tag         – lyhyt tunniste osion tyypille, esim. "OOC" tai "IC"
//    description – hakijalle näytettävä kuvaus osion alussa
//    questions   – lista tämän osion kysymyksistä
//
//  Jokaisella kysymyksellä on:
//    id          – yksilöllinen tunniste  ← ÄLÄ muuta tätä, se tallentaa vastauksen
//    type        – kentän tyyppi (katso tyypit alla)
//    label       – kysymyksen teksti hakijalle
//
//  Valinnaiset lisätiedot kysymykselle:
//    hint        – ohjeteksti kysymyksen alla (harmaa, pieni teksti)
//    placeholder – esimerkkiteksti tyhjässä kentässä
//    scenario    – lainattu tilannekuvaus (käytä tilannekysymyksissä)
//    options     – vastausvaihtoehdot listana (pakollinen radio- ja dropdown-kentille)
//    required    – true = pakollinen  /  false = vapaaehtoinen  (oletus: true)
//    minLength   – vapaan tekstikentän vähimmäismerkkimäärä
//    maxLength   – vapaan tekstikentän maksimimerkkimäärä
//    minValue    – pienin sallittu numero (number-kentille)
//    maxValue    – suurin sallittu numero (number-kentille)
//    showIf      – ehto milloin kenttä näytetään (katso ehdot alempana)
//
//  ---------------------------------------------------------------
//  KENTÄN TYYPIT:
//    "text"      – lyhyt tekstikenttä  (nimi, käyttäjätunnus…)
//    "number"    – numerokenttä        (ikä…)
//    "textarea"  – pitkä vapaa tekstikenttä
//    "dropdown"  – pudotusvalikko, hakija valitsee yhden
//    "radio"     – nappivalinta, hakija valitsee yhden
//
//  ---------------------------------------------------------------
//  EHDOT showIf-kentässä:
//  Kirjoita yksi arvoista alle. Kenttä piilotetaan ellei ehto täyty.
//
//    "isNewPlayer"              – vain tulokkaille        (Serious RP alle 6 kk)
//    "isVeteranPlayer"          – vain kokeneille          (Serious RP vähintään 1–2 v)
//    "isMiddleTier"             – vain keskitasolle        (ei tulokas eikä veteraani)
//    "isNotNewPlayer"           – kaikille paitsi tulokkaille
//    "isNewFiveM"               – vain jos ei yhtään FiveM-kokemusta
//    "hasShortServerTime"       – vain jos palvelinaika alle 1 kk
//    "hasLessExp"               – vain jos Serious RP -kokemusta on jonkin verran
//    "hasPriorRoleExp"          – vain jos on aiempaa kokemusta tästä roolista
//    "hasBan"                   – vain jos on porttikieltoja
//    "hasNoMic"                 – vain jos ei mikrofonin
//    "hasDualRole"              – vain jos on kaksoisrooli toisessa yksikössä
//    "hasNoLicense"             – vain jos ajokorttikenttä sisältää "ei"
//    "hasCriminalRecord"        – vain jos rikosrekisterissä merkintöjä
//    "hasSeriousCriminalRecord" – vain jos merkittäviä rikosrekisterimerkintöjä
//    "hasRoleExp"               – vain jos hahmolla on kokemusta tästä tehtävästä
//    "hasNoRoleExp"             – vain jos hahmolla ei lainkaan kokemusta
//    "lowWeeklyHours"           – vain jos peliaika alle 5 h/vko
// -----------------------------------------------------------------

var SECTIONS = [

  // ===============================================================
  //  OSIO 1 – OOC: Hakijan perustiedot
  // ===============================================================
  {
    title: "Hakijan perustiedot",
    tag: "OOC",
    description: "Vain välttämättömät oikean maailman tiedot hakemuksen käsittelyä varten. Vastauksesi ohjaavat seuraavien osioiden kysymyksiä, jotta hakemus on kaikille reilu.",
    questions: [

      {
        id: "dc",
        type: "text",
        label: "Discord käyttäjänimi",
        placeholder: "esim. nimimerkki",
      },

      {
        id: "did",
        type: "text",
        label: "Discord ID",
        placeholder: "17–20 numeroa",
        hint: "Ota kehittäjätila käyttöön Discordissa, napsauta profiiliasi hiiren oikealla ja valitse Kopioi käyttäjätunnus.",
      },

      {
        id: "age",
        type: "number",
        label: "OOC ikä",
        maxValue: 99,
        // Minimi asetetaan automaattisesti SETTINGS.minimumAge-arvosta yllä
      },

      {
        id: "fv",
        type: "dropdown",
        label: "FiveM kokemuksen määrä",
        options: [
          "Ei aiempaa kokemusta",
          "Alle 6 kuukautta",
          "6–12 kuukautta",
          "1–2 vuotta",
          "2–4 vuotta",
          "Yli 4 vuotta",
        ],
      },

      {
        id: "sr",
        type: "radio",
        label: "Serious RP kokemuksen määrä",
        options: [
          "Ei aiempaa kokemusta",
          "Alle 6 kuukautta",
          "6–12 kuukautta",
          "1–2 vuotta",
          "2–4 vuotta",
          "Yli 4 vuotta",
        ],
      },

      {
        id: "fvq",
        type: "radio",
        label: "Oletko tutustunut FiveM:n perustoimintoihin, kuten hahmon hallintaan, radioon ja ajoneuvoihin?",
        showIf: "isNewFiveM",
        options: ["Kyllä", "Osittain", "En vielä"],
      },

      {
        id: "hr",
        type: "dropdown",
        label: "Kuinka kauan olet pelannut tällä palvelimella?",
        options: [
          "Alle viikko",
          "1–4 viikkoa",
          "1–3 kuukautta",
          "Yli 3 kuukautta",
        ],
      },

      {
        id: "rl",
        type: "radio",
        label: "Oletko lukenut palvelimen säännöt?",
        showIf: "hasShortServerTime",
        options: ["Kyllä, kokonaan", "Osittain", "En vielä"],
      },

      {
        id: "mg",
        type: "textarea",
        label: "Selitä omin sanoin, mitä metagaming ja powergaming tarkoittavat ja miten ne näkyvät tässä roolissa.",
        showIf: "hasShortServerTime",
        minLength: 60,
        maxLength: 800,
      },

      {
        id: "em",
        type: "radio",
        label: "Onko sinulla aiempaa kokemusta tästä tai vastaavasta roolista toisella palvelimella?",
        showIf: "hasLessExp",
        options: [
          "Ei",
          "Kyllä, yhdellä palvelimella",
          "Kyllä, useammalla palvelimella",
        ],
      },

      {
        id: "emd",
        type: "textarea",
        label: "Millä palvelimilla ja kuinka kauan? Miksi lopetit tai vaihdoit palvelinta?",
        showIf: "hasPriorRoleExp",
        minLength: 60,
        maxLength: 900,
      },

      {
        id: "bn",
        type: "radio",
        label: "Onko sinulla porttikieltoja tai varoituksia millään palvelimella?",
        options: ["Ei", "Kyllä, vanhentuneita", "Kyllä, voimassa olevia"],
      },

      {
        id: "bnd",
        type: "textarea",
        label: "Kerro rehellisesti, mistä ja milloin kyse on ja mitä olet oppinut.",
        showIf: "hasBan",
        minLength: 40,
        maxLength: 800,
      },

      {
        id: "wk",
        type: "dropdown",
        label: "Kuinka paljon ehdit pelata viikossa?",
        options: [
          "Alle 5 tuntia",
          "5–10 tuntia",
          "10–20 tuntia",
          "Yli 20 tuntia",
        ],
      },

      {
        id: "wkd",
        type: "textarea",
        label: "Miten varmistat aktiivisuutesi ja osallistumisesi koulutuksiin?",
        showIf: "lowWeeklyHours",
        minLength: 40,
        maxLength: 600,
      },

      {
        id: "mc",
        type: "radio",
        label: "Onko sinulla toimiva mikrofoni ja vakaa Discord-yhteys?",
        options: ["Kyllä", "Ei vielä"],
      },

      {
        id: "mcd",
        type: "text",
        label: "Milloin arvioit saavasi toimivan mikrofonin käyttöösi?",
        showIf: "hasNoMic",
        placeholder: "esim. 2 viikon sisällä",
      },

      {
        id: "dl",
        type: "radio",
        label: "Onko sinulla rooli toisessa yksikössä tällä palvelimella?",
        options: ["Ei", "Kyllä"],
      },

      {
        id: "dld",
        type: "textarea",
        label: "Miten erotat roolit toisistaan ja vältät eturistiriidat?",
        showIf: "hasDualRole",
        minLength: 60,
        maxLength: 800,
      },

    ],
  },


  // ===============================================================
  //  OSIO 2 – IC: Henkilötiedot
  // ===============================================================
  {
    title: "Henkilötiedot",
    tag: "IC",
    description: "Hahmosi henkilöllisyys ja tausta. Vastaa kaikkiin kohtiin hahmon näkökulmasta.",
    questions: [

      {
        id: "nm",
        type: "text",
        label: "Hahmon koko nimi",
        placeholder: "Etunimi Sukunimi",
      },

      {
        id: "ca",
        type: "number",
        label: "Hahmon ikä",
        minValue: 18,
        maxValue: 80,
      },

      {
        id: "nat",
        type: "text",
        label: "Hahmon kansalaisuus",
        placeholder: "esim. Suomi",
      },

      {
        id: "res",
        type: "text",
        label: "Hahmon asuinpaikka",
        placeholder: "Kaupunki tai kaupunginosa",
      },

      {
        id: "edu",
        type: "textarea",
        label: "Hahmon koulutustausta",
        minLength: 30,
        maxLength: 600,
      },

      {
        id: "job",
        type: "text",
        label: "Hahmon nykyinen ammatti",
      },

      {
        id: "wh",
        type: "textarea",
        label: "Hahmon aikaisempi työhistoria",
        minLength: 40,
        maxLength: 900,
      },

      {
        id: "lic",
        type: "text",
        label: "Hahmon ajokorttiluokat",
        placeholder: "esim. B, C1 tai ei ajokorttia",
      },

      {
        id: "lcd",
        type: "textarea",
        label: "Miten hahmosi hankkii ajo-oikeuden hälytysajoa varten?",
        showIf: "hasNoLicense",
        minLength: 30,
        maxLength: 500,
      },

      {
        id: "rr",
        type: "radio",
        label: "Hahmon rikosrekisteri",
        options: [
          "Ei merkintöjä",
          "Vähäisiä merkintöjä",
          "Merkittäviä merkintöjä",
        ],
      },

      {
        id: "rrd",
        type: "textarea",
        label: "Tarkenna rikosrekisterimerkinnät",
        showIf: "hasCriminalRecord",
        minLength: 20,
        maxLength: 600,
      },

      {
        id: "rrs",
        type: "textarea",
        label: "Miten merkinnät vaikuttavat hahmosi soveltuvuuteen tähän tehtävään ja miten hän on muuttanut elämäänsä?",
        showIf: "hasSeriousCriminalRecord",
        minLength: 60,
        maxLength: 800,
      },

      {
        id: "ls",
        type: "textarea",
        label: "Hahmon yleinen elämäntilanne",
        minLength: 40,
        maxLength: 900,
      },

    ],
  },


  // ===============================================================
  //  OSIO 3 – IC: Koulutus ja osaaminen
  // ===============================================================
  {
    title: "Koulutus ja osaaminen",
    tag: "IC",
    description: "Hahmosi aiempi kokemus, koulutus ja valmiudet tähän tehtävään.",
    questions: [

      {
        id: "exp",
        type: "radio",
        label: "Onko hahmollasi aikaisempaa kokemusta tästä tai vastaavasta tehtävästä?",
        options: ["Kyllä, merkittävästi", "Jonkin verran", "Ei lainkaan"],
      },

      {
        id: "expd",
        type: "textarea",
        label: "Kuvaile kokemusta tarkemmin",
        showIf: "hasRoleExp",
        minLength: 40,
        maxLength: 900,
      },

      {
        id: "exn",
        type: "textarea",
        label: "Miten hahmosi aikoo hankkia tarvittavan osaamisen ennen tehtäviin siirtymistä?",
        showIf: "hasNoRoleExp",
        minLength: 40,
        maxLength: 900,
      },

      {
        id: "bg",
        type: "textarea",
        label: "Millainen koulutustausta hahmollasi on?",
        minLength: 40,
        maxLength: 900,
      },

      {
        id: "sk",
        type: "textarea",
        label: "Mitä taitoja hahmosi omaa, joista olisi hyötyä tässä tehtävässä?",
        minLength: 40,
        maxLength: 900,
      },

      {
        id: "fa",
        type: "textarea",
        label: "Onko hahmosi suorittanut tehtävään liittyviä koulutuksia tai opintoja?",
        minLength: 20,
        maxLength: 900,
      },

      {
        id: "sa",
        type: "textarea",
        label: "Millaiseksi hahmosi arvioi oman osaamisensa tällä hetkellä?",
        minLength: 40,
        maxLength: 900,
      },

    ],
  },


  // ===============================================================
  //  OSIO 4 – IC: Motivaatio
  // ===============================================================
  {
    title: "Motivaatio",
    tag: "IC",
    description: "Miksi hahmosi hakee yksikköön ja mitä hän tavoittelee.",
    questions: [

      {
        id: "mo",
        type: "textarea",
        label: "Miksi hahmosi haluaa hakea tähän yksikköön?",
        minLength: 60,
        maxLength: 1000,
      },

      {
        id: "ki",
        type: "textarea",
        label: "Mikä sai hahmosi kiinnostumaan tästä tehtävästä?",
        minLength: 60,
        maxLength: 1000,
      },

      {
        id: "od",
        type: "textarea",
        label: "Mitä hahmosi odottaa työltä?",
        minLength: 40,
        maxLength: 1000,
      },

      {
        id: "tu",
        type: "textarea",
        label: "Millaisena hahmosi näkee tulevaisuutensa tässä yksikössä?",
        minLength: 40,
        maxLength: 1000,
      },

      {
        id: "li",
        type: "textarea",
        label: "Miksi hahmosi olisi hyvä lisä yksikköön?",
        minLength: 60,
        maxLength: 1000,
      },

    ],
  },


  // ===============================================================
  //  OSIO 5 – IC: Tilannekysymykset
  //
  //  Kuudes tilanne näytetään vain yhdelle kokemustasoryhmälle
  //  kerrallaan. Älä muuta showIf-arvoja riveillä s6n / s6m / s6v.
  // ===============================================================
  {
    title: "Tilannekysymykset",
    tag: "IC",
    description: "Realistisia työtilanteita. Vastaa hahmosi näkökulmasta ja kuvaile toiminta vaihe vaiheelta. Vastausten vähimmäispituus ja kuudes tilanne mukautuvat Serious RP -kokemukseesi, jotta arviointi on kaikille reilu.",
    questions: [

      {
        id: "s1",
        type: "textarea",
        label: "Tilanne 1: Vakava liikenneonnettomuus",
        scenario: "Yövuorossa yksikkösi saa kiireellisen hälytyksen: kolmen ajoneuvon kolari valtatiellä, useita loukkaantuneita ja yksi henkilö jumissa autossa. Kuvaile hahmosi toiminta matkalta kohteeseen aina tilanteen päättymiseen: tilannearvio, potilaiden priorisointi, yhteistyö muiden viranomaisten kanssa ja potilaiden luovutus jatkohoitoon.",
        minLength: 150,
        maxLength: 2000,
      },

      {
        id: "s2",
        type: "textarea",
        label: "Tilanne 2: Hoidosta kieltäytyvä potilas",
        scenario: "Potilas on kaatunut ja päästä vuotaa verta, mutta hän kieltäytyy hoidosta ja kuljetuksesta, vaikka hänen tilansa vaikuttaa vakavalta. Miten hahmosi toimii? Kerro, mitä hän sanoo ja tekee, miten hän arvioi potilaan päätöskykyä ja miten tapahtuma dokumentoidaan.",
        minLength: 150,
        maxLength: 2000,
      },

      {
        id: "s3",
        type: "textarea",
        label: "Tilanne 3: Aggressiivinen henkilö",
        scenario: "Päihtynyt henkilö käyttäytyy uhkaavasti eikä suostu yhteistyöhön, ja paikalla on myös levottomia sivullisia. Kuinka hahmosi pyrkii ratkaisemaan tilanteen oman ja työparinsa turvallisuutta unohtamatta, ja milloin hän pyytää virka-apua?",
        minLength: 150,
        maxLength: 2000,
      },

      {
        id: "s4",
        type: "textarea",
        label: "Tilanne 4: Odottamaton viivästys",
        scenario: "Muu yksikkö pyytää tiimiäsi odottamaan turvallisessa paikassa, koska tapahtumapaikka ei ole vielä turvallinen. Radiosta kuuluu, että tilanne saattaa heikentyä. Miten hahmosi suhtautuu tilanteeseen, mitä hän viestii ja miten hän valmistautuu?",
        minLength: 150,
        maxLength: 2000,
      },

      {
        id: "s5",
        type: "textarea",
        label: "Tilanne 5: Vakava virhe työvuorossa",
        scenario: "Hahmosi tekee vakavan virheen työvuoronsa aikana. Kuinka hän käsittelee tapahtuman: miten hän toimii heti, kenelle hän kertoo ja miten hän kantaa seuraukset ja oppii virheestä?",
        minLength: 150,
        maxLength: 2000,
      },

      {
        id: "s6n",
        type: "textarea",
        label: "Tilanne 6: Ensimmäinen työvuoro",
        showIf: "isNewPlayer",
        scenario: "Olet ensimmäisessä työvuorossasi, ja kokeneempi työparisi pyytää sinua tekemään toimenpiteen, jonka osaamisestasi et ole varma. Kohde on vakaa mutta tilanne on herkkä. Miten hahmosi toimii, mitä hän sanoo työparilleen ja miten hän varmistaa turvallisuuden?",
        minLength: 150,
        maxLength: 2000,
      },

      {
        id: "s6m",
        type: "textarea",
        label: "Tilanne 6: Viestintä paineessa",
        showIf: "isMiddleTier",
        scenario: "Kohteessa on useita ahdistuneita sivullisia, jotka vaativat tietoa tilanteesta, ja samalla sinun pitäisi jatkaa tehtävää. Miten hahmosi kommunikoi heidän kanssaan ja huolehtii tehtävän jatkuvuudesta?",
        minLength: 150,
        maxLength: 2000,
      },

      {
        id: "s6v",
        type: "textarea",
        label: "Tilanne 6: Johtajan päätös",
        showIf: "isVeteranPlayer",
        scenario: "Suuressa tilanteessa resursseja on selvästi vähemmän kuin tarvitaan, ja hahmosi toimii ensimmäisenä paikalle saapuneen yksikön johtajana. Kuvaile, miten hän jakaa tehtävät, priorisoi kohteet, pyytää lisäresursseja ja perustelee vaikeat päätökset jälkikäteen.",
        minLength: 150,
        maxLength: 2000,
      },

    ],
  },


  // ===============================================================
  //  OSIO 6 – IC: Haastattelu ja lisätiedot
  // ===============================================================
  {
    title: "Haastattelu ja lisätiedot",
    tag: "IC",
    description: "Viimeiset lisätiedot ennen yhteenvetoa.",
    questions: [

      {
        id: "vp",
        type: "textarea",
        label: "Kerro vapaasti lisää hahmostasi",
        minLength: 60,
        maxLength: 1500,
      },

      {
        id: "tuo",
        type: "textarea",
        label: "Mitä hahmosi toisi yksikköön?",
        minLength: 40,
        maxLength: 1000,
      },

      {
        id: "tav",
        type: "textarea",
        label: "Onko hahmollasi tavoitteita tai suunnitelmia tähän tehtävään liittyen?",
        minLength: 30,
        maxLength: 1000,
      },

      {
        id: "nwx",
        type: "textarea",
        label: "Miten aiot opetella yksikön toimintatavat ja millaista tukea toivot alkuun?",
        showIf: "isNewPlayer",
        minLength: 60,
        maxLength: 900,
      },

      {
        id: "mt",
        type: "radio",
        label: "Haluaisitko perehdytyksen tai mentorin ensimmäisiin vuoroihin?",
        showIf: "isNewPlayer",
        options: ["Kyllä, mielelläni", "En tarvitse"],
      },

      {
        id: "vtx",
        type: "textarea",
        label: "Mitä aiemmasta kokemuksestasi voit tuoda yksikköön, ja miten huomioit eri palvelinten erilaiset toimintatavat?",
        showIf: "isVeteranPlayer",
        minLength: 60,
        maxLength: 900,
      },

      {
        id: "tr",
        type: "radio",
        label: "Olisitko valmis toimimaan uusien jäsenten kouluttajana tulevaisuudessa?",
        showIf: "isVeteranPlayer",
        options: ["Kyllä", "Ehkä myöhemmin", "En"],
      },

      {
        id: "mui",
        type: "textarea",
        label: "Onko hakemuksessa jotain, mitä haluaisit vielä tuoda esiin?",
        required: false,
        minLength: 0,
        maxLength: 1000,
      },

    ],
  },

];
