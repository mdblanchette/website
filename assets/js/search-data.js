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
  },{id: "nav-projects",
          title: "projects",
          description: "",
          section: "Navigation",
          handler: () => {
            window.location.href = "/projects/index.html";
          },
        },{id: "nav-contact",
          title: "contact",
          description: "",
          section: "Navigation",
          handler: () => {
            window.location.href = "/contact/";
          },
        },{id: "post-building-a-trilingual-anki-pipeline-with-ios-shortcuts-and-the-claude-api",
      
        title: "Building a Trilingual Anki Pipeline with iOS Shortcuts and the Claude API",
      
      description: "a flashcard creation pipeline that lives in a text box",
      section: "Posts",
      handler: () => {
        
          window.location.href = "/project/2026/add-trilingual-anki/";
        
      },
    },{id: "post-smart-debt-settler",
      
        title: "Smart Debt Settler",
      
      description: "making the experience of handling finances after a night out not annoying",
      section: "Posts",
      handler: () => {
        
          window.location.href = "/project/2025/smart-debt-settler/";
        
      },
    },{id: "post-multimodal-ai-assistant-my-gpt-4o-alternative",
      
        title: "MultiModal AI Assistant, My GPT-4o Alternative",
      
      description: "plugged a bunch of apis together to make my own ai assistant",
      section: "Posts",
      handler: () => {
        
          window.location.href = "/project/2024/ai-assistant/";
        
      },
    },{id: "post-ai-algorithmic-trading-bot",
      
        title: "AI Algorithmic Trading Bot",
      
      description: "a small bot i played around with that traded stocks based on news sentiment",
      section: "Posts",
      handler: () => {
        
          window.location.href = "/project/2023/algotrading-bot/";
        
      },
    },{id: "post-hkust-corporate-consulting-project-sponsored-by-jpmorgan",
      
        title: "HKUST Corporate Consulting Project Sponsored by JPMorgan",
      
      description: "an ETF client and market analysis dashboard for jpmorgan asset management",
      section: "Posts",
      handler: () => {
        
          window.location.href = "/project/2023/temg4950l/";
        
      },
    },{id: "post-hkust-corporate-prototyping-project",
      
        title: "HKUST Corporate Prototyping Project",
      
      description: "a bond credit rating migration prediction tool for corporate banking and fixed-income related sponsors",
      section: "Posts",
      handler: () => {
        
          window.location.href = "/project/2023/temg4940c/";
        
      },
    },{id: "post-project-melo-summit",
      
        title: "Project Melo Summit",
      
      description: "a TED-style summit for over 500 ceos from around the world",
      section: "Posts",
      handler: () => {
        
          window.location.href = "/project/2022/project-melo-summit/";
        
      },
    },{id: "post-questionbank-scraper",
      
        title: "Questionbank Scraper",
      
      description: "a tool that automated my preparation before tutoring my students",
      section: "Posts",
      handler: () => {
        
          window.location.href = "/project/2020/questionbank-scraper/";
        
      },
    },{id: "news-a-simple-inline-announcement",
          title: 'A simple inline announcement.',
          description: "",
          section: "News",},{id: "news-a-long-announcement-with-details",
          title: 'A long announcement with details',
          description: "",
          section: "News",handler: () => {
              window.location.href = "/news/announcement_2/";
            },},{id: "news-a-simple-inline-announcement-with-markdown-emoji-sparkles-smile",
          title: 'A simple inline announcement with Markdown emoji! :sparkles: :smile:',
          description: "",
          section: "News",},{
        id: 'social-email',
        title: 'email',
        section: 'Socials',
        handler: () => {
          window.open("mailto:%6D%69%63%68%61%65%6C%64%62%6C%61%6E%63%68%65%74%74%65@%67%6D%61%69%6C.%63%6F%6D", "_blank");
        },
      },{
        id: 'social-github',
        title: 'GitHub',
        section: 'Socials',
        handler: () => {
          window.open("https://github.com/mdblanchette", "_blank");
        },
      },{
        id: 'social-linkedin',
        title: 'LinkedIn',
        section: 'Socials',
        handler: () => {
          window.open("https://www.linkedin.com/in/michaelblanchette", "_blank");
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
