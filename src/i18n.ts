import i18n from "i18next";
import { initReactI18next } from "react-i18next";
import LanguageDetector from "i18next-browser-languagedetector";

const resources = {
  en: {
    translation: {
      nav: {
        about: "About",
        experience: "Experience",
        skills: "Skills",
        projects: "Projects",
        contact: "Contact",
        label: "Main navigation",
        menu: "Toggle menu",
        language: "Switch language",
        theme: "Toggle dark mode",
      },
      hero: {
        title: "Software Developer",
        description:
          "Full stack developer at Ramboll. I work mainly with C# and Vue, and occasionally break things in other languages too.",
        getInTouch: "Get In Touch",
        viewProjects: "View Projects",
      },
      about: {
        title: "About Me",
        p1: "I'm a passionate software developer with expertise in modern web technologies. I have experience in both frontend and backend development, and I enjoy working on projects that allow me to learn and grow as a developer. I'm a quick learner and a team player who is always eager to contribute and produce high-quality code.",
        p2: "When I'm not coding, you'll likely find me either Muay Thai boxing or playing tennis.",
        location: "Tampere, Finland",
      },
      experience: {
        title: "Experience",
        present: "Present",
        summer: "Summer",
        jobs: {
          ramboll: {
            title: "Full Stack Developer",
            company: "Ramboll Finland Oy",
            p1: "Developing and maintaining Circle By Ramboll which is a platform for real estate asset management software that minimizes vacant spaces and maximizes the returns of the real estate portfolio.",
            p2: "In addition to developing and maintaining the core application, I have also been implementing various integrations for specific customer needs. Core stack: C# .NET, Vue.js, MSSQL and GCP.",
          },
          taksi: {
            title: "Full Stack Developer Trainee",
            company: "Taksi Tampere Oy",
            p1: "Developed a small internal tool to help billing team to handle taxi ride data and payments.",
            p2: "Core stack: Python, Flask and React.",
          },
          school: {
            title: "Bachelor's Degree Programme in Software Engineering",
            company: "Tampere University of Applied Sciences",
            p1: 'Studied software development with a focus on web development. I also completed a student exchange at Instituto Superior de Engenharia do Porto (ISEP) in Portugal during winter 2022-2023. I did my thesis on the topic of "Using GitHub Copilot to Advance Software Development" which included a case study on the implementation of an AI pair programmer in a development team.',
            thesis: "Thesis",
          },
        },
      },
      skills: {
        title: "Skills Matrix",
        frontend: "Frontend",
        backend: "Backend",
        tools: "Tools & Others",
        aiTools: "AI Tools",
        matrix: {
          skill: "Skill",
          fundamental: "Fundamental",
          intermediate: "Intermediate",
          advanced: "Advanced",
          expert: "Expert",
          master: "Master",
        },
        description:
          "The table is a self-assessment of my skills in different technologies. Nowadays, I feel the gap between fundamental and good is small thanks to AI tools like GitHub Copilot. For this reason, I have put AI tools in their own category and rated them highly, as I believe they are a significant factor in the future of software development.",
      },
      projects: {
        title: "Projects",
        code: "Code",
        demo: "Live Demo",
        viewDetails: "View details",
        viewDetailsFor: "{{title}}: view details",
        items: {
          taxHelper: {
            title: "Tax Helper",
            description:
              "Web application to make tax reports from cryptocurrency transaction files. Made out of personal need to simplify the tax reporting process for cryptocurrency transactions.",
          },
          projectDiary: {
            title: "Project Diary",
            description:
              "A project management and tracking application built with modern web technologies. A simple UI project to practice React and TypeScript.",
          },
          homeAutomation: {
            title: "Home Automation",
            description:
              "A self-hosted smart home running on my own Linux server. Home Assistant is the hub, with Matter and MQTT devices, music in every room, and private remote access over a VPN. Before that I built a setup with Node-RED on an Android tablet.",
          },
          QuestionsApp: {
            title: "Questions App",
            description:
              "A simple web application built with React and JavaScript. Made to my graduation party. The game has a board with different categories and players select a question from the board and answers it.",
          },
          personalWebsite: {
            title: "Personal Website",
            description:
              "The website you are currently on! Built with React, TypeScript and i18next. I built this website as an alternative to a traditional CV and to have a place to share my projects and skills in a more interactive way.",
          },
        },
        details: {
          close: "Close project details",
          taxHelper: {
            summary:
              "A web app that turns cryptocurrency transaction exports into capital-gains reports. It parses a broker CSV, calculates cost basis with FIFO, and produces a downloadable PDF report bundle. I built it for my own tax reporting and turned it into a full-stack portfolio project.",
            images: {
              welcome:
                "Tax Helper welcome screen with the guided steps for uploading a transaction file.",
              upload:
                "Tax Helper upload dialog for choosing a CSV transaction file.",
            },
            problemTitle: "Problem and my role",
            problem:
              "Broker exports are not tax reports. Matching purchase lots to sales, handling fees and deemed costs, and proving the numbers add up is manual work. I designed the domain model, the calculation rules, the API and the frontend.",
            featuresTitle: "Features",
            features: [
              "CSV import with validation and clear errors",
              "FIFO cost basis per cryptocurrency, with deemed-cost rule",
              "Fail-closed inventory check, so a report is not produced when the history is incomplete",
              "PDF reports per cryptocurrency, bundled as a ZIP, optionally filtered by year",
              "Finnish and English interface with a guided upload flow",
            ],
            stackTitle: "Tech stack",
            stack: [
              ".NET 10",
              "ASP.NET Core Minimal APIs",
              "Clean Architecture (Domain, Application, Infrastructure, API)",
              "QuestPDF",
              "React",
              "TypeScript",
              "Vite",
              "Playwright",
              "GitHub Actions",
            ],
            highlightsTitle: "Recent highlights",
            highlights: [
              {
                text: "Exact decimal money arithmetic replaces floating point, with golden-vector tests that pin the expected outputs",
                date: "2026-11-25",
              },
              {
                text: "Inventory shortfalls fail closed instead of producing partial reports",
                date: "2026-11-09",
              },
              {
                text: "The CSV parser rejects malformed rows, duplicate headers and negative amounts, and handles quoted newlines and CR-only files",
                date: "2026-11-30 to 2026-12-02",
              },
              {
                text: "Fees are shown separately, not folded into cost basis",
                date: "2026-12-12",
              },
              {
                text: "Keyboard-accessible upload dialog with focus trap",
                date: "2026-12-12",
              },
            ],
            statusTitle: "Status",
            status:
              "Prototype and portfolio project, not a production tax service. Reports are informational and not tax advice. Authentication is in progress and not shipped. Binance is a configuration placeholder, not a working integration.",
            privacyTitle: "Privacy",
            privacy:
              "Reports are kept in server memory and removed after download or after 30 minutes.",
            repoLink: "GitHub repository",
            wikiLink: "Project wiki",
          },
        },
      },
      contact: {
        title: "Get In Touch",
        description: "",
      },
      footer: {
        rights: "All rights reserved.",
      },
    },
  },
  fi: {
    translation: {
      nav: {
        about: "Tietoa",
        experience: "Kokemus",
        skills: "Taidot",
        projects: "Projektit",
        contact: "Yhteystiedot",
        label: "Päävalikko",
        menu: "Avaa tai sulje valikko",
        language: "Vaihda kieltä",
        theme: "Vaihda tumma tila päälle tai pois",
      },
      hero: {
        title: "Ohjelmistokehittäjä",
        description:
          "Full stack kehittäjä Rambollilla. Työskentelen pääasiassa C#:lla ja Vuella, mutta rikon softaa välillä myös muilla kielillä.",
        getInTouch: "Ota yhteyttä",
        viewProjects: "Katso projektit",
      },
      about: {
        title: "Tietoja minusta",
        p1: "Olen motivoitunut ja tuloshakuinen Full Stack -kehittäjä, jolta hoituu sekä frontend- että backend-kehitys. Minulta löytyy kokemusta myös esimerkiksi integraatioiden toteuttamisesta suunnittelusta aina julkaisuun asti. Olen nopea oppimaan uusia teknologioita ja työkaluja. Pystyn itseohjautuvaan työskentelyyn sekä työskentelen mielelläni tiimin jäsenenä muita auttaen, ja pyrin aina tuottamaan laadukasta koodia.",
        p2: "Jos en koodaa, olen todennäköisesti joko thainyrkkeilemässä tai pelaamassa tennistä.",
        location: "Tampere, Suomi",
      },
      experience: {
        title: "Kokemus",
        present: "nyt",
        summer: "Kesä",
        jobs: {
          ramboll: {
            title: "Full Stack Developer",
            company: "Ramboll Finland Oy",
            p1: "Circle By Ramboll sovelluksen kehitys ja ylläpito. Circle on älykäs kiinteistöomaisuuden ja vuokrauksen hallintaohjelmisto, joka minimoi hukkaneliöt ja maksimoi kiinteistöportfolion tuotot.",
            p2: "Sovelluksen kehittämisen ja ylläpidon lisäksi olen myös ollut toteuttamassa erilaisia integraatioita asiakkaiden tarpeisiin. Stäkki: C# .NET, Vue.js, MSSQL ja GCP.",
          },
          taksi: {
            title: "Full Stack Developer harjoittelija",
            company: "Taksi Tampere Oy",
            p1: "Kehitin pienen työkalun auttamaan laskutustiimiä taksimatkojen tietojen ja maksujen käsittelyssä.",
            p2: "Stäkki: Python, Flask ja React.",
          },
          school: {
            title: "Tietotekniikan insinöörin tutkinto-ohjelma",
            company: "Tampereen ammattikorkeakoulu",
            p1: 'Opiskelin ohjelmistokehitystä painottuen web-kehitykseen. Suoritin myös opiskelijavaihdon Instituto Superior de Engenharia do Porto (ISEP) -korkeakoulussa Portugalissa talvella 2022-2023. Opinnäytetyöni tein aiheena "GitHub Copilotin käyttö ohjelmistokehityksen edistämiseksi", jossa selvitettiin tekoälypariohjelmoijan käyttöönottoa kehitystiimissä.',
            thesis: "Opinnäytetyö",
          },
        },
      },
      skills: {
        title: "Taitotaulukko",
        frontend: "Frontend",
        backend: "Backend",
        tools: "Työkalut & Muut",
        aiTools: "AI-työkalut",
        matrix: {
          skill: "Taito",
          fundamental: "Perusteet",
          intermediate: "Keskitaso",
          advanced: "Hyvä",
          expert: "Kiitettävä",
          master: "Erinomainen",
        },
        description:
          "Taulukko on itsearviointi taidoistani eri teknologioissa. Perusteet ja keskitason voisi ajatella Junior-tasoksi, hyvän ja kiitettävän Mid-tasoksi ja erinomaisen Senior-tasoksi. Nykypäivänä perusteiden ja hyvän välinen ero on mielestäni pieni tekoälytyökalujen, kuten GitHub Copilotin ansiosta. Tämän vuoksi olen nostanut AI-työkalut omaan kategoriaansa ja arvioinut ne korkealle, koska uskon niiden olevan merkittävä tekijä ohjelmistokehityksen tulevaisuudessa.",
      },
      projects: {
        title: "Projektit",
        code: "Repo",
        demo: "Live Demo",
        viewDetails: "Katso lisätiedot",
        viewDetailsFor: "{{title}}: katso lisätiedot",
        items: {
          taxHelper: {
            title: "Luovutusvoittoverolaskuri",
            description:
              "Ohjelma luovutusvoittoveroraporttien tekemiseen kryptovaluuttojen transaktiotiedostoista. Tehty omaan tarpeeseen yksinkertaistamaan kryptovaluuttojen veroraportointia.",
          },
          projectDiary: {
            title: "Projektipäiväkirja",
            description:
              "Projektinhallinta- ja seurantasovellus, joka auttaa seuraamaan projektien etenemistä ja tehtävien suorittamista. Yksinkertainen käyttöliittymäprojekti Reactin ja TypeScriptin harjoitteluun.",
          },
          homeAutomation: {
            title: "Kotiautomaatio",
            description:
              "Itse ylläpitämä kotiautomaatio omalla Linux-palvelimellani: Home Assistant keskuksena, Matter- ja MQTT-laitteet, musiikki joka huoneeseen ja etäkäyttö suojatun VPN-yhteyden kautta. Aiemmin käytin Node-RED:iä Android-tabletilla.",
          },
          QuestionsApp: {
            title: "Questions App",
            description:
              "Yksinkertainen web-sovellus, joka on rakennettu Reactilla ja JavaScriptillä. Tehty valmistujaisjuhliini. Pelissä on taulu erilaisilla kategorioilla, ja pelaajat valitsevat taulusta kysymyksen, johon vastaavat. Eri kysymyksistä saa eri määrän pisteitä, ja voittaja on se, jolla on eniten pisteitä pelin lopussa.",
          },
          personalWebsite: {
            title: "Portfoliosivut",
            description:
              "Sivu, jolla olet parhaillaan! Tehty Reactilla, TypeScriptillä ja i18nextillä. Tein tämän sivuston vaihtoehdoksi perinteiselle CV:lle ja saadakseni paikan jossa jakaa projektejani ja tietojani, jota on helpompi päivittää ja ylläpitää.",
          },
        },
        details: {
          close: "Sulje projektin lisätiedot",
          taxHelper: {
            summary:
              "Web-sovellus, joka muuttaa kryptovaluuttojen transaktiotiedostot luovutusvoittoraporteiksi. Se lukee pörssin CSV-tiedoston, laskee hankintamenon FIFO-menetelmällä ja tuottaa ladattavan PDF-raportit.",
            images: {
              welcome:
                "Luovutusvoittoverolaskurin aloitusnäkymä, jossa on ohjatut vaiheet transaktiotiedoston lataamiseen.",
              upload:
                "Luovutusvoittoverolaskurin latausikkuna CSV-transaktiotiedoston valitsemiseen.",
            },
            problemTitle: "Ongelma ja oma rooli",
            problem:
              "Pörssien CSV-raportit eivät ole suoraan veroilmoituksia. Hankintaerien kohdistaminen myynteihin ja tarkistus, että luvut täsmäävät, on ollut käsityötä. Suunnittelin tähän laskentasäännöt, API:n ja käyttöliittymän helpottamaan verotuksenprosessia.",
            featuresTitle: "Ominaisuudet",
            features: [
              "CSV-tuonti validoinnilla ja selkeillä virheilmoituksilla",
              "FIFO-hankintameno kryptovaluutoittain, hankintameno-olettama huomioiden",
              "Tietojen tarkistus, joka estää raportin tuottamisen, jos historia on puutteellinen",
              "PDF-raportit kryptovaluutoittain ZIP-pakettina, tarvittaessa vuosirajauksella",
              "Suomen- ja englanninkielinen käyttöliittymä sekä ohjattu latausvaihe",
            ],
            stackTitle: "Teknologiat",
            stack: [
              ".NET 10",
              "ASP.NET Core Minimal APIs",
              "Clean Architecture (Domain, Application, Infrastructure, API)",
              "QuestPDF",
              "React",
              "TypeScript",
              "Vite",
              "Playwright",
              "GitHub Actions",
            ],
            highlightsTitle: "Viimeaikaiset kohokohdat",
            highlights: [
              {
                text: "Tarkka desimaalilaskenta korvaa liukuluvut, ja golden-vector-testit lukitsevat odotetut tulokset",
                date: "2026-11-25",
              },
              {
                text: "Varastovajeet pysäyttävät raportin tuottamisen osittaisen raportin sijaan",
                date: "2026-11-09",
              },
              {
                text: "CSV-jäsennin hylkää virheelliset rivit, päällekkäiset otsikot ja negatiiviset määrät sekä osaa lukea lainausmerkeissä olevat rivinvaihdot ja pelkkää CR-rivinvaihtoa käyttävät tiedostot",
                date: "2026-11-30 – 2026-12-02",
              },
              {
                text: "Kulut näytetään erikseen, eikä niitä lasketa mukaan hankintamenoon",
                date: "2026-12-12",
              },
              {
                text: "Näppäimistöllä käytettävä latausikkuna, jossa fokus pysyy ikkunan sisällä",
                date: "2026-12-12",
              },
            ],
            statusTitle: "Tila",
            status:
              "Prototyyppi ja portfolio-projekti, ei tuotantokäyttöön tarkoitettu veropalvelu. Raportit ovat informatiivisia. Kirjautuminen on kesken eikä ole julkaistu. Suomalaiset kryptopörssit alkavat välittämään tiedot suoraan verottajalle joten tämän palvelun tarve poistuu käytännössä.",
            privacyTitle: "Tietosuoja",
            privacy:
              "Raportit säilytetään palvelimen muistissa ja poistetaan latauksen jälkeen tai 30 minuutin kuluttua.",
            repoLink: "GitHub-repositorio",
            wikiLink: "Projektin wiki",
          },
        },
      },
      contact: {
        title: "Ota yhteyttä",
        description: "",
      },
      footer: {
        rights: "Kaikki oikeudet pidätetään.",
      },
    },
  },
};

i18n
  .use(LanguageDetector)
  .use(initReactI18next)
  .init({
    resources,
    fallbackLng: "en",
    interpolation: {
      escapeValue: false, // React already safes from xss
    },
  });

export default i18n;
