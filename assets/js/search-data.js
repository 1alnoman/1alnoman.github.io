// get the ninja-keys element
const ninja = document.querySelector('ninja-keys');

// add the home and posts menu items
ninja.data = [{
    id: "nav-about",
    title: "about",
    section: "Navigation",
    handler: () => {
      window.location.href = "/";
    },
  },{id: "nav-publications",
          title: "publications",
          description: "* denotes equal contribution. See also my ORCID profile.",
          section: "Navigation",
          handler: () => {
            window.location.href = "/publications/";
          },
        },{id: "nav-projects",
          title: "projects",
          description: "Research projects and software I have built.",
          section: "Navigation",
          handler: () => {
            window.location.href = "/projects/";
          },
        },{id: "nav-teaching",
          title: "teaching",
          description: "Courses I have supported as a teaching assistant and lecturer.",
          section: "Navigation",
          handler: () => {
            window.location.href = "/teaching/";
          },
        },{id: "nav-cv",
          title: "CV",
          description: "A downloadable PDF version is available via the button on the right.",
          section: "Navigation",
          handler: () => {
            window.location.href = "/cv/";
          },
        },{id: "nav-blog",
          title: "blog",
          description: "",
          section: "Navigation",
          handler: () => {
            window.location.href = "/blog/";
          },
        },{id: "news-graduated-from-buet-and-joined-iqvia-as-a-software-development-engineer",
          title: 'Graduated from BUET and joined IQVIA as a Software Development Engineer.',
          description: "",
          section: "News",},{id: "news-our-paper-scribbledom-a-semi-supervised-method-for-spatial-domain-detection-using-scribble-annotated-histology-images-is-published-in-bioinformatics-tada",
          title: 'Our paper ScribbleDom, a semi-supervised method for spatial domain detection using scribble-annotated histology...',
          description: "",
          section: "News",},{id: "news-received-the-iqvia-impact-silver-award-for-my-work-on-the-agentic-ai-assistant-for-the-orchestrated-analytics-platform",
          title: 'Received the IQVIA Impact Silver Award for my work on the agentic AI...',
          description: "",
          section: "News",},{id: "news-started-my-ph-d-in-computer-science-at-virginia-tech-advised-by-dr-palash-sashittal",
          title: 'Started my Ph.D. in Computer Science at Virginia Tech, advised by Dr. Palash...',
          description: "",
          section: "News",},{id: "news-our-critical-evaluation-of-histology-images-for-spatial-domain-detection-is-published-in-bmc-genomics",
          title: 'Our critical evaluation of histology images for spatial domain detection is published in...',
          description: "",
          section: "News",},{id: "news-fatesens-our-framework-for-sensitivity-analysis-of-cell-fate-trajectories-is-published-in-bioinformatics-as-part-of-the-eccb-2026-proceedings-sparkles",
          title: 'FateSens, our framework for sensitivity analysis of cell fate trajectories, is published in...',
          description: "",
          section: "News",},{id: "news-serving-as-a-graduate-teaching-assistant-for-cs-3414-numerical-methods-at-virginia-tech-in-fall-2026",
          title: 'Serving as a Graduate Teaching Assistant for CS 3414: Numerical Methods at Virginia...',
          description: "",
          section: "News",},{id: "news-attended-eccb-2026-in-geneva-switzerland-switzerland",
          title: 'Attended ECCB 2026 in Geneva, Switzerland. :switzerland:',
          description: "",
          section: "News",},{id: "projects-fatesens",
          title: 'FateSens',
          description: "Sensitivity analysis of cell fate trajectories from single-cell transcriptomics",
          section: "Projects",handler: () => {
              window.location.href = "/projects/1_fatesens/";
            },},{id: "projects-scribbledom",
          title: 'ScribbleDom',
          description: "Semi-supervised spatial domain detection from scribble-annotated histology images",
          section: "Projects",handler: () => {
              window.location.href = "/projects/2_scribbledom/";
            },},{id: "projects-do-histology-images-help",
          title: 'Do histology images help?',
          description: "A statistical evaluation of histology images in spatial domain detection",
          section: "Projects",handler: () => {
              window.location.href = "/projects/3_histology_eval/";
            },},{id: "projects-mobile-banking-system",
          title: 'Mobile Banking System',
          description: "A Django + Oracle web app built entirely on raw SQL",
          section: "Projects",handler: () => {
              window.location.href = "/projects/4_mobile_banking/";
            },},{id: "projects-multiplayer-creature-battle-game",
          title: 'Multiplayer Creature-Battle Game',
          description: "A networked Java/JavaFX game for teaching object-oriented programming",
          section: "Projects",handler: () => {
              window.location.href = "/projects/5_multiplayer_game/";
            },},{id: "projects-mancala-ai",
          title: 'Mancala AI',
          description: "An adversarial-search agent for the classic Mancala board game",
          section: "Projects",handler: () => {
              window.location.href = "/projects/6_mancala_ai/";
            },},{id: "projects-hall-management-system",
          title: 'Hall Management System',
          description: "A MERN-stack app for managing university residence halls",
          section: "Projects",handler: () => {
              window.location.href = "/projects/7_hall_management/";
            },},{
        id: 'social-email',
        title: 'email',
        section: 'Socials',
        handler: () => {
          window.open("mailto:%6E%6F%6D%61%6E@%76%74.%65%64%75", "_blank");
        },
      },{
        id: 'social-orcid',
        title: 'ORCID',
        section: 'Socials',
        handler: () => {
          window.open("https://orcid.org/0000-0003-3738-264X", "_blank");
        },
      },{
        id: 'social-github',
        title: 'GitHub',
        section: 'Socials',
        handler: () => {
          window.open("https://github.com/1alnoman", "_blank");
        },
      },{
        id: 'social-linkedin',
        title: 'LinkedIn',
        section: 'Socials',
        handler: () => {
          window.open("https://www.linkedin.com/in/abdullah-al-noman-494968265", "_blank");
        },
      },{
        id: 'social-x',
        title: 'X',
        section: 'Socials',
        handler: () => {
          window.open("https://twitter.com/noman34359", "_blank");
        },
      },{
        id: 'social-cv',
        title: 'CV',
        section: 'Socials',
        handler: () => {
          window.open("/assets/pdf/Abdullah_Al_Noman_CV.pdf", "_blank");
        },
      },{
        id: 'social-rss',
        title: 'RSS Feed',
        section: 'Socials',
        handler: () => {
          window.open("/feed.xml", "_blank");
        },
      },{
      id: 'light-theme',
      title: 'Change theme to light',
      description: 'Change the theme of the site to Light',
      section: 'Theme',
      handler: () => {
        setThemeSetting("light");
      },
    },
    {
      id: 'dark-theme',
      title: 'Change theme to dark',
      description: 'Change the theme of the site to Dark',
      section: 'Theme',
      handler: () => {
        setThemeSetting("dark");
      },
    },
    {
      id: 'system-theme',
      title: 'Use system default theme',
      description: 'Change the theme of the site to System Default',
      section: 'Theme',
      handler: () => {
        setThemeSetting("system");
      },
    },];
