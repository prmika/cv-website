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
        description: "The table is a self-assessment of my skills in different technologies. Nowadays, I feel the gap between fundamental and good is small thanks to AI tools like GitHub Copilot. For this reason, I have put AI tools in their own category and rated them highly, as I believe they are a significant factor in the future of software development.",
      },
      projects: {
        title: "Projects",
        code: "Code",
        demo: "Live Demo",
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
      },
      contact: {
        title: "Get In Touch",
        description:
          "",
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
        description: "Taulukko on itsearviointi taidoistani eri teknologioissa. Perusteet ja keskitason voisi ajatella Junior-tasoksi, hyvän ja kiitettävän Mid-tasoksi ja erinomaisen Senior-tasoksi. Nykypäivänä perusteiden ja hyvän välinen ero on mielestäni pieni tekoälytyökalujen, kuten GitHub Copilotin ansiosta. Tämän vuoksi olen nostanut AI-työkalut omaan kategoriaansa ja arvioinut ne korkealle, koska uskon niiden olevan merkittävä tekijä ohjelmistokehityksen tulevaisuudessa.",
      },
      projects: {
        title: "Projektit",
        code: "Repo",
        demo: "Live Demo",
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
      },
      contact: {
        title: "Ota yhteyttä",
        description:
          "",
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
