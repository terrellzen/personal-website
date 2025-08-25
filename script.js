document.addEventListener("DOMContentLoaded", function () {
  const toggleBtn = document.getElementById("toggle-lang");
  const hamburger = document.getElementById("hamburger");
  const navLeft = document.getElementById("navLeft");
  const navRight = document.getElementById("navRight");
  let currentLang = "en";

  // Skills carousel functionality
  const skillItems = document.querySelectorAll('.skills-carousel .carousel-item');
  let currentSkill = 0;
  const totalSkills = skillItems.length;
  // const prevBtn = document.querySelector('.skills-carousel .prev-btn');
  // const nextBtn = document.querySelector('.skills-carousel .next-btn');
  let autoPlayInterval;

  function showSkill(index) {
    skillItems[currentSkill].classList.remove('active');
    currentSkill = index;
    skillItems[currentSkill].classList.add('active');
  }

  function showNextSkill() {
    showSkill((currentSkill + 1) % totalSkills);
  }

  function showPrevSkill() {
    showSkill((currentSkill - 1 + totalSkills) % totalSkills);
  }

  function startAutoPlay() {
    autoPlayInterval = setInterval(showNextSkill, 4000);
  }

  function stopAutoPlay() {
    clearInterval(autoPlayInterval);
  }

  // Button click events
  // prevBtn.addEventListener('click', () => {
  //   stopAutoPlay();
  //   showPrevSkill();
  //   startAutoPlay();
  // });

  // nextBtn.addEventListener('click', () => {
  //   stopAutoPlay();
  //   showNextSkill();
  //   startAutoPlay();
  // });

  // Initialize
  startAutoPlay();

  // Mobile menu toggle functionality
  if (hamburger) {
    hamburger.addEventListener("click", function() {
      hamburger.classList.toggle("active");
      navLeft.classList.toggle("active");
      navRight.classList.toggle("active");
    });

    // Close mobile menu when clicking on a nav link
    document.querySelectorAll(".nav-link").forEach(link => {
      link.addEventListener("click", function() {
        hamburger.classList.remove("active");
        navLeft.classList.remove("active");
        navRight.classList.remove("active");
      });
    });

    // Close mobile menu when clicking outside
    document.addEventListener("click", function(event) {
      if (!hamburger.contains(event.target) && 
          !navLeft.contains(event.target) && 
          !navRight.contains(event.target)) {
        hamburger.classList.remove("active");
        navLeft.classList.remove("active");
        navRight.classList.remove("active");
      }
    });
  }

  // English and German translations
  const translations = {
    about: {
      en: `I'm a Software Technology graduate with a passion for building modern, efficient solutions. In my free time, I explore emerging technologies, develop personal projects, and continuously sharpen my skills. I run a variety of self-hosted applications because I enjoy tinkering, automating tasks, and discovering new ways tech can simplify life.\n
      My journey into technology began in high school, where I took an introductory course in computer technologies. That's when I built my first website—and realized how much I loved the diverse and ever-evolving world of tech. Initially pursuing a degree in criminal justice, I made a pivotal decision to switch paths and enrolled in the Computer Software Technology program at the University of Arizona Global Campus. That shift marked the beginning of my career in IT. \n
      After graduating, I spent time substitute teaching at the high school level, including a semester-long role as a permanent sub. This experience helped me develop strong communication skills and the confidence to speak effectively in front of diverse audiences.\n
      My first role in the IT sector was at TaxSlayer, where I gained hands-on experience in software development. I worked with languages like C# and frameworks such as .NET and React.js, applying both my academic knowledge and self-taught skills. The position operated within an Agile/Scrum environment, involving daily standups, weekly deliverables, and close collaboration with state agencies to test and approve software functionality. I also became proficient in Azure package management and pre-deployment testing. \n
      Later, I relocated to New York and joined All-Mode Communications, diving deeper into the telecom side of IT. Though my title was Installation Technician, the role was expansive and transformative. I handled everything from running Ethernet cables and configuring VLANs for secure VoIP communication, to setting up and maintaining Windows servers and VMware machines. I collaborated with IT admin teams on upgrades and even developed in-house tools to streamline operations and create custom solutions for clients. This role sharpened my problem-solving skills and exposed me to real-world customer support scenarios, often involving unique and complex challenges. \n
      Now, I'm returning to my birthplace in Germany to pursue the next chapter of my career. With recent changes in citizenship laws, I'm in the process of reclaiming my German citizenship through family declaration—opening new doors for professional growth and international collaboration.`,
      de: `Ich bin Absolvent im Bereich Softwaretechnologie mit einer Leidenschaft für moderne und effiziente Lösungen. In meiner Freizeit erkunde ich mich ueber neue Technologien, entwickle eigene Projekte und erweitere kontinuierlich meine Fähigkeiten. Dabei betreibe ich eine Vielzahl selbstgehosteter Anwendungen, da ich gerne tüftle, Prozesse automatisiere und herausfinde, wie Technologie mein Leben vereinfachen kann.\n
      Mein Weg in die IT begann bereits in der Gymnasium, als ich einen Einführungskurs in Computertechnologien belegte. Dort erstellte ich meine erste Website und entdeckte meine Begeisterung für die vielfältige Welt der Technik und Technologie. Ursprünglich studierte ich Strafrecht, entschied mich jedoch für einen Richtungswechsel und wechselte an die University of Arizona Global Campus in das Studienprogramm ,Computer Software Technology“. Dieser Schritt markierte den Beginn meiner beruflichen Laufbahn in der IT-Branche.\n
      Nach meinem Abschluss arbeitete ich als Vertretungslehrer an einer Gymnasium, darunter auch ein halbjähriger Einsatz als feste Lehrkraft. Diese Erfahrung hat mir geholfen, meine Kommunikationsfähigkeiten zu stärken und sicher vor unterschiedlichen Zielgruppen aufzutreten.\n
      Meine erste Position im IT-Bereich hatte ich bei TaxSlayer, wo ich praktische Erfahrungen in der Softwareentwicklung sammelte. Ich arbeitete mit Programmiersprachen wie C# sowie mit Frameworks wie .NET und React.js und konnte sowohl mein akademisches Wissen als auch meine autodidaktisch erworbenen Kenntnisse anwenden. Die Arbeit erfolgte in einem agilen Scrum-Umfeld mit täglichen Stand-ups und wöchentlichen Aufgaben. Dabei entwickelte ich Sicherheit im Umgang mit Azure-Paketverwaltung und in der Durchführung von Tests vor der Bereitstellung. Zudem arbeitete ich eng mit staatlichen Behörden zusammen, um Softwarefunktionen zu testen und Freigaben zu erhalten.\n
      Später zog ich nach New York und übernahm eine Position bei All-Mode Communications, um mein Wissen im Bereich Telekommunikation zu vertiefen. Obwohl meine Rolle offiziell als Installationstechniker bezeichnet wurde, war sie äußerst vielseitig und prägend. Ich verlegte Netzwerkkabel, konfigurierte VLANs für sichere VoIP-Kommunikation, richtete Windows-Server und VMware-Maschinen ein und wartete diese. Darüber hinaus arbeitete ich mit IT-Administratoren an Upgrades, entwickelte interne Tools zur Effizienzsteigerung sowie maßgeschneiderte Lösungen für Kunden. Diese Tätigkeit schärfte meine Problemlösungskompetenz und brachte mich in direkten Kontakt mit Kunden, deren Anliegen oft komplex und individuell waren.\n
      Nun kehre ich in meine Geburtsland (Deutschland) zurück, um den nächsten Schritt meiner Karriere zu gehen. Dank neuer gesetzlicher Regelungen bin ich dabei, meine deutsche Staatsbürgerschaft über eine familiäre Erklärung zurückzuerlangen, und freue mich auf neue berufliche Chancen sowie internationale Zusammenarbeit.`
    },

    hobbies: {
      en: [
        "Coding personal projects",
        "Exploring New Technologies and Devices",
        "3D printing and design",
        "Learning German",
        "Exploring cloud and server setups",
        "Self Hosting",
        "American Football",
        "Gaming",
        "Traveling"
      ],
      de: [
        "Eigene Programmierprojekte",
        "Neue Technologien und Geräte erkunden",
        "3D-Druck und Design",
        "Deutsch lernen",
        "Cloud- und Server-Setups erkunden",
        "Selbsthosting",
        "American Football",
        "Gaming",
        "Reisen"
      ]
    },

    allmode: {
      en: `As an Installation Technician at All-Mode Communications, I was responsible for deploying and maintaining both premise-based and hosted VoIP phone systems. This included configuring Windows Server environments for Mitel voice software, setting up VLANs for secure communication, and troubleshooting network issues. I provided end-to-end technical support for VoIP phones, servers, and software configurations, while also running and certifying Ethernet cabling across commercial sites. My role involved collaborating with IT admin teams to perform upgrades and ensure infrastructure reliability. I also developed internal tools to streamline operations and delivered tailored solutions for clients with unique technical requirements.`,
      de: `Als Installationstechniker bei All-Mode Communications war ich für die Bereitstellung und Wartung von VoIP-Telefonsystemen (lokal und gehostet) verantwortlich. Dazu gehörte die Konfiguration von Windows-Server-Umgebungen für Mitel-Sprachsoftware, die Einrichtung von VLANs für sichere Kommunikation sowie die Fehlerbehebung bei Netzwerkproblemen. Ich bot umfassenden technischen Support für VoIP-Telefone, Server und Softwarekonfigurationen und verlegte sowie zertifizierte Ethernet-Kabel in Geschäftsgebäuden. Die Zusammenarbeit mit IT-Administratoren zur Durchführung von Upgrades und zur Sicherstellung einer zuverlässigen Infrastruktur gehörte ebenso zu meinen Aufgaben. Darüber hinaus entwickelte ich interne Tools zur Effizienzsteigerung und realisierte maßgeschneiderte Lösungen für Kunden mit individuellen Anforderungen.`
    },

    taxslayer: {
      en: `At TaxSlayer, I contributed to the full software development lifecycle using Microsoft and open-source technologies. My responsibilities included designing, coding, testing, and debugging applications in C# and React.js, while integrating backend systems with modern front-end frameworks. I collaborated with developers and QA teams on code reviews and enhancements, and worked closely with state agencies to validate software functionality and ensure compliance with government standards. Operating within an Agile/Scrum environment, I participated in daily standups and sprint planning, and gained hands-on experience with Azure DevOps, version control, and pre-deployment testing. I also maintained technical documentation and supported application troubleshooting.`,
      de: `Bei TaxSlayer war ich am gesamten Softwareentwicklungszyklus unter Verwendung von Microsoft- und Open-Source-Technologien beteiligt. Zu meinen Aufgaben gehörten das Design, die Programmierung, das Testen und Debuggen von Anwendungen in C# und React.js sowie die Integration von Backendsystemen mit modernen Frontend-Frameworks. Ich arbeitete eng mit Entwicklern und QA-Teams bei Code-Reviews und Verbesserungen zusammen und kooperierte mit staatlichen Behörden zur Validierung der Softwarefunktionen und zur Einhaltung gesetzlicher Vorgaben. In einem agilen Scrum-Umfeld nahm ich an täglichen Stand-ups und Sprint-Planungen teil und sammelte praktische Erfahrungen mit Azure DevOps, Versionskontrolle und Tests vor der Bereitstellung. Zudem pflegte ich technische Dokumentationen und unterstützte die Fehlerbehebung bei Anwendungen.`
    },

    education: {
      en: "Bachelor's degree in Computer Software Technology - University of Arizona Global Campus",
      de: "Bachelor-Abschluss in Computer-Softwaretechnologie - University of Arizona Global Campus"
    },

    homeText: {
      en: "Welcome to my personal portfolio website.\nUse the navigation to explore more about me, my skills, and how to get in touch.",
      de: "Willkommen auf meiner persönlichen Portfolio-Website.\nNutzen Sie die Navigation, um mehr über mich, meine Fähigkeiten und Kontaktmöglichkeiten zu erfahren."
    },

    contactText: {
      en: "The best way to get in contact with me is via email.\nterrell.sampson.work@outlook.com",
      de: "Der beste Weg, um mit mir in Kontakt zu treten, ist per E-Mail.\nterrell.sampson.work@outlook.com"
    },
    skills: {
      csharp: {
        title: { en: "C#", de: "C#" },
        description: {
          en: "C# was my primary language at TaxSlayer, surprisingly learned overnight before an interview. It quickly became a language I mastered and used extensively in professional projects.",
          de: "C# war meine Hauptprogrammiersprache bei TaxSlayer, die ich überraschenderweise über Nacht vor einem Vorstellungsgespräch gelernt habe. Schnell meisterte ich diese Sprache und setzte sie in vielen Projekten professionell ein."
        }
      },
      critical_thinking: {
        title: { en: "Critical Thinking", de: "Kritisches Denken" },
        description: {
          en: "I consistently apply strong analytical skills, often devising innovative solutions during studies and optimizing workflows at work.",
          de: "Ich wende konsequent ausgeprägte analytische Fähigkeiten an, entwickle oft innovative Lösungen während des Studiums und optimiere Arbeitsabläufe im Job."
        }
      },
      html_css_js: {
        title: { en: "HTML, CSS, Javascript", de: "HTML, CSS, Javascript" },
        description: {
          en: "Through building multiple personal websites and professional experience, I have developed strong skills in core web technologies essential for effective and responsive designs.",
          de: "Durch den Aufbau zahlreicher persönlicher Webseiten und berufliche Erfahrungen habe ich fundierte Kenntnisse in den Kerntechnologien des Webs erworben, die für effektives und responsives Design unerlässlich sind."
        }
      },
      listener: {
        title: { en: "Listener", de: "Zuhörer" },
        description: {
          en: "I practice attentive listening and objective analysis, enabling meaningful feedback and meaningful collaboration.",
          de: "Ich praktiziere aufmerksames Zuhören und objektive Analyse, was konstruktive Rückmeldungen und Zusammenarbeit ermöglicht."
        }
      },
      networking: {
        title: { en: "Networking (Firewalls, VLANs, DNS, etc.)", de: "Netzwerktechnik (Firewalls, VLANs, DNS, usw.)" },
        description: {
          en: "Developed strong networking skills through professional tasks and personal labs, including VPNs, zero trust networks, and wired/wireless setups ensuring security and reliability.",
          de: "Durch berufliche Aufgaben und persönliche Labore entwickelte ich umfangreiche Netzwerkkenntnisse, einschließlich VPNs, Zero Trust-Netzwerken sowie verkabelten und drahtlosen Setups für Sicherheit und Zuverlässigkeit."
        }
      },
      python: {
        title: { en: "Python", de: "Python" },
        description: {
          en: "Python was fundamental in my studies, forming the basis of many school projects. Additionally, I have completed several personal projects using Python, building a solid multi-year experience.",
          de: "Python war ein Grundpfeiler meines Studiums und die Basis vieler Schulprojekte. Zusätzlich habe ich diverse persönliche Projekte in Python realisiert und dadurch mehrjährige Erfahrung aufgebaut."
        }
      },
      quick_learner: {
        title: { en: "Quick Learner", de: "Schnelle Auffassungsgabe" },
        description: {
          en: "Praised for my ability to rapidly acquire new skills—from programming languages to deploying websites—driven by an eager and motivated mindset.",
          de: "Gelobt für meine Fähigkeit, schnell neue Fähigkeiten zu erlernen—von Programmiersprachen bis zur Website-Bereitstellung—getrieben von Neugier und Motivation."
        }
      },
      reactjs: {
        title: { en: "React.js", de: "React.js" },
        description: {
          en: "I first learned React by creating a mini accounting game during an impromptu coding challenge. My experience at TaxSlayer further strengthened my expertise using React in production environments.",
          de: "Ich lernte React zunächst durch die Entwicklung eines Mini-Buchhaltungsspiels bei einer spontanen Programmieraufgabe. Meine Zeit bei TaxSlayer hat meine Erfahrung im professionellen Einsatz von React weiter vertieft."
        }
      },
      restfulapi: {
        title: { en: "Restful API", de: "Restful API" },
        description: {
          en: "Primarily engaged with Restful APIs in personal projects for hobby and learning purposes.",
          de: "Ich habe mich hauptsächlich in persönlichen Projekten aus Interesse und Lernzwecken mit Restful APIs beschäftigt."
        }
      },
      sql: {
        title: { en: "SQL", de: "SQL" },
        description: {
          en: "Extensive experience working with SQL on personal projects and self-hosted applications like NextCloud. At All-Mode, I occasionally accessed databases directly to troubleshoot and update systems.",
          de: "Umfangreiche Erfahrung mit SQL bei persönlichen Projekten und selbstgehosteten Anwendungen wie NextCloud. Bei All-Mode habe ich gelegentlich direkt Datenbanken zur Fehlerbehebung und Systemanpassung genutzt."
        }
      },
      version_control: {
        title: { en: "Version Control", de: "Versionsverwaltung" },
        description: {
          en: "I manage most projects with Git, building a solid foundation that includes exposure to Azure DevOps version control practices from my time at TaxSlayer.",
          de: "Ich verwalte die meisten Projekte mit Git und habe durch meine Zeit bei TaxSlayer auch Erfahrungen mit der Versionsverwaltung in Azure DevOps gesammelt."
        }
      },
      virtual_machines: {
        title: { en: "Virtual Machines", de: "Virtuelle Maschinen" },
        description: {
          en: "Experienced with virtual machine deployment and management, including building a powerful home Proxmox server and configuring VMware for VoIP at work.",
          de: "Erfahren im Einsatz und der Verwaltung virtueller Maschinen, einschließlich des Aufbaus eines leistungsstarken Proxmox-Servers zu Hause und der VMware-Konfiguration für VoIP bei der Arbeit."
        }
      },
      windows_server: {
        title: { en: "Windows Server", de: "Windows Server" },
        description: {
          en: "At All-Mode, I deployed numerous physical and virtual Windows servers for voice systems, adapting quickly to new challenges such as custom driver installs and Active Directory configurations.",
          de: "Bei All-Mode habe ich zahlreiche physische und virtuelle Windows-Server für Sprachsysteme bereitgestellt und mich schnell an Herausforderungen wie Treiberinstallationen und Active Directory angepasst."
        }
      },
      xml: {
        title: { en: "XML", de: "XML" },
        description: {
          en: "Used XML in TaxSlayer projects as well as in personal projects for data import/export beyond traditional SQL databases.",
          de: "Ich habe XML in Projekten bei TaxSlayer sowie in persönlichen Projekten für den Datenimport/-export außerhalb traditioneller SQL-Datenbanken verwendet."
        }
      }
    }
  };

  // Function to update skills section based on currentLang
  function updateSkills() {
    const skillsContainer = document.getElementById("skills-container");
    if (!skillsContainer) return;

    let skillsHTML = '';
    const skills = translations.skills;
    let isFirst = true;

    for (const key in skills) {
      if (skills.hasOwnProperty(key)) {
        const skill = skills[key];
        const title = skill.title ? skill.title[currentLang] : key;
        const desc = skill.description ? skill.description[currentLang] : "";

        skillsHTML += `
          <div class="carousel-item${isFirst ? ' active' : ''}" id="skill-${key}">
            <h3>${title}</h3>
            <p>${desc}</p>
          </div>
        `;
        isFirst = false;
      }
    }

    // Add controls if needed as separate HTML or keep as it is
    const controlsHTML = `
      <button class="carousel-btn prev-btn" aria-label="Previous skill">&lt;</button>
      <button class="carousel-btn next-btn" aria-label="Next skill">&gt;</button>
    `;

    skillsContainer.innerHTML = skillsHTML + controlsHTML;

    // Reinitialize the carousel event handlers after updating DOM
    bindCarouselControls();
  }

  function bindCarouselControls() {
    // Re-query all items and buttons (because recreated)
    window.skillItems = document.querySelectorAll('#skills-container .carousel-item');
    window.prevBtn = document.querySelector('#skills-container .prev-btn');
    window.nextBtn = document.querySelector('#skills-container .next-btn');

    window.currentSkill = 0;
    window.totalSkills = window.skillItems.length;
    window.autoPlayInterval && clearInterval(window.autoPlayInterval);

    function showSkill(index) {
      window.skillItems[window.currentSkill].classList.remove('active');
      window.currentSkill = index;
      window.skillItems[window.currentSkill].classList.add('active');
    }

    function showNext() {
      showSkill((window.currentSkill + 1) % window.totalSkills);
    }

    function showPrev() {
      showSkill((window.currentSkill - 1 + window.totalSkills) % window.totalSkills);
    }

    function startAutoPlay() {
      window.autoPlayInterval = setInterval(showNext, 4000);
    }

    function stopAutoPlay() {
      clearInterval(window.autoPlayInterval);
    }

    if (window.prevBtn && window.nextBtn) {
      window.prevBtn.onclick = () => {
        stopAutoPlay();
        showPrev();
        startAutoPlay();
      };
      window.nextBtn.onclick = () => {
        stopAutoPlay();
        showNext();
        startAutoPlay();
      };
    }

    startAutoPlay();
  }

  function switchLanguage() {
    currentLang = currentLang === "en" ? "de" : "en";

    // Update skills section
    updateSkills();

    // Update headings with data attributes
    document.querySelectorAll("h2, h3, label, button[data-en]").forEach(el => {
      const text = el.getAttribute(`data-${currentLang}`);
      if (text) el.textContent = text;
    });

    // Update home page text
    const homeText = document.getElementById("home-text");
    if (homeText) {
      homeText.innerHTML = translations.homeText[currentLang].replace('\n', '<br>');
    }

    // Update contact page text
    const contactText = document.getElementById("contact-text");
    if (contactText) {
      contactText.innerHTML = translations.contactText[currentLang].replace('\n', '<br>');
    }

    // Update About Me page
    const aboutText = document.getElementById("about-text");
    if (aboutText) {
      aboutText.innerHTML = translations.about[currentLang].replaceAll('\n', '<br>');
    }

    // Update Hobbies list
    const hobbiesList = document.getElementById("hobbies-list");
    if (hobbiesList && translations.hobbies) {
      hobbiesList.innerHTML = "";
      translations.hobbies[currentLang].forEach(item => {
        const li = document.createElement("li");
        li.textContent = item;
        hobbiesList.appendChild(li);
      });
    }

    // Update CV page - Work Experience
    const allmodeP = document.querySelector("#allmode p");
    if (allmodeP) {
      allmodeP.textContent = translations.allmode[currentLang];
    }

    const taxslayerP = document.querySelector("#taxslayer p");
    if (taxslayerP) {
      taxslayerP.textContent = translations.taxslayer[currentLang];
    }

    // Update Education section
    const educationP = document.querySelector("#education p");
    if (educationP) {
      educationP.textContent = translations.education[currentLang];
    }

    // Update toggle button label
    if (toggleBtn) {
      toggleBtn.textContent = currentLang === "en" ? "Deutsch" : "English";
    }

    // Close mobile menu after language switch
    if (hamburger) {
      hamburger.classList.remove("active");
      navLeft.classList.remove("active");
      navRight.classList.remove("active");
    }
  }

  // Event listeners
  if (toggleBtn) {
    toggleBtn.addEventListener("click", switchLanguage);
  }

  

  // Handle contact form submission
  // const contactForm = document.getElementById("contact-form");
  // if (contactForm) {
  //   contactForm.addEventListener("submit", function(e) {
  //     e.preventDefault();
  //     alert(currentLang === "en" ? 
  //       "Thank you for your message! I'll get back to you soon." : 
  //       "Vielen Dank für Ihre Nachricht! Ich melde mich bald bei Ihnen.");
  //   });
  // }

  // Initialize page with English content
  switchLanguage();
  // Switch back to English as default
  if (currentLang === "de") {
    switchLanguage();
  }
});