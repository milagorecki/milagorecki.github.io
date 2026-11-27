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
  },{id: "news-our-work-amortized-bayesian-decision-making-for-simulation-based-models-got-accepted-at-tmlr",
          title: 'Our work “Amortized Bayesian Decision Making for simulation-based models” got accepted at TMLR!...',
          description: "",
          section: "News",},{id: "news-our-work-monoculture-or-multiplicity-which-is-it-got-accepted-at-neurips",
          title: 'Our work “Monoculture or Multiplicity: Which is it?” got accepted at NeurIPS!',
          description: "",
          section: "News",},{id: "news-heading-to-san-diego-to-present-our-work-monoculture-or-multiplicity-which-is-it-at-neurips-happy-to-connect-if-you-re-around",
          title: 'Heading to San Diego to present our work, “Monoculture or Multiplicity: Which Is...',
          description: "",
          section: "News",},{id: "news-my-latest-paper-does-reasoning-make-language-models-agree-is-now-available-as-a-preprint-we-examine-how-reasoning-affects-agreement-among-language-models",
          title: 'My latest paper, “Does Reasoning Make Language Models Agree?”, is now available as...',
          description: "",
          section: "News",},{id: "news-i-ll-be-in-paris-for-the-ellis-unconference-and-neurips-december-7-13-if-you-re-around-i-d-love-to-catch-up-or-say-hello-over-a-cup-of-coffee-or-on-a-walk-drop-me-a-message",
          title: 'I’ll be in Paris for the ELLIS UnConference and NeurIPS, December 7–13. If...',
          description: "",
          section: "News",},{
        id: 'social-bluesky',
        title: 'Bluesky',
        section: 'Socials',
        handler: () => {
          window.open("", "_blank");
        },
      },{
        id: 'social-email',
        title: 'email',
        section: 'Socials',
        handler: () => {
          window.open("mailto:%6D%69%6C%61.%67%6F%72%65%63%6B%69@%74%75%65%62%69%6E%67%65%6E.%6D%70%67.%64%65", "_blank");
        },
      },{
        id: 'social-scholar',
        title: 'Google Scholar',
        section: 'Socials',
        handler: () => {
          window.open("https://scholar.google.com/citations?user=9_3s6VUAAAAJ", "_blank");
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
