import "./root.css";

const COLOR_PRIMARY = "#1f2d3d";
const COLOR_MUTED = "#555";
const COLOR_TEXT = "#222";

const sectionTitle = {
  fontSize: "16px",
  marginBottom: "10px",
  fontWeight: 700,
  color: COLOR_PRIMARY,
  borderBottom: `2px solid ${COLOR_PRIMARY}`,
  paddingBottom: "3px",
  textTransform: "uppercase",
  letterSpacing: "0.5px",
};

const experiences = [
  {
    title: "Senior Front-end Developer",
    company: "Bitex",
    location: "Tehran, Iran",
    dates: "January 2024 - Present",
    bullets: [
      "Built and maintained the cryptocurrency exchange web platform using React, Next.js, and TypeScript, delivering real-time market data, order books, and price charts over WebSockets.",
      "Developed responsive, mobile-first trading interfaces for spot buy/sell orders, wallet balances, and transaction history, focusing on accuracy, performance, and a smooth user experience under high market volatility.",
      "Integrated wallet connectivity and on-chain interactions with web3.js and Solidity smart contracts, enabling secure deposits, withdrawals, and transaction tracking.",
      "Implemented secure authentication flows including two-factor authentication and KYC onboarding, working closely with back-end and security teams to protect user assets.",
    ],
  },
  {
    title: "Lead Front-end Developer",
    company: "kian Digital",
    location: "Tehran, Iran",
    dates: "January 2022 - December 2023",
    bullets: [
      "Led frontend implementation of 3 major projects, reducing average page load time by 45% and increasing user engagement by 30% through optimized React and Next.js implementation.",
      "Partnered with back-end developers and designers to translate business requirements into technical solutions, resulting in 20% faster feature delivery and 15% reduction in production bugs.",
      "Deployed modern authentication mechanisms and connected RESTful APIs, reducing security incidents by 90% and improving API response times by 40%.",
      "Conducted code reviews and thorough testing using Jest and React Testing Library, achieving 95% code coverage and reducing post-deployment issues by 60%.",
    ],
  },
  {
    title: "Senior Front-end Developer",
    company: "Supnex",
    location: "Dubai, UAE (Remote)",
    dates: "January 2020 - December 2021",
    bullets: [
      "Accelerated team productivity by 10% through refactoring the project's resources, cutting feature implementation cycles by 25% and increasing code reusability by 40%.",
      "Established and enhanced a customized, accessible UI library and design system incorporating Material Design principles, resulting in a 40% reduction in bundle size and a 70% increase in personalization metrics.",
      "Streamlined admin panel for product management, leading to a 10% support team efficiency improvement and reducing customer ticket resolution time by 35%.",
      "Coordinated with DevOps teams to containerize front-end applications using Docker, enhancing deployment efficiency by 25%, reducing deployment failures by 80%, and orchestrating seamless deployments with Kubernetes.",
    ],
  },
  {
    title: "Front-end Developer",
    company: "Elevāt",
    location: "United States (Remote)",
    dates: "July 2018 - December 2019",
    bullets: [
      "Developed and maintained a scalable admin panel that improved data processing efficiency by 40% through enhanced querying and visualization features, reducing report generation time from 2 hours to 30 minutes.",
      "Directed a team of 8 developers across 2 high-impact projects, delivering a 30% improvement in API response times through refined database schema design and efficient CRUD operations, resulting in 50% faster data retrieval.",
    ],
  },
  {
    title: "Front-end Developer",
    company: "Round Table Apps",
    location: "Sydney, Australia (Remote)",
    dates: "January 2017 - June 2018",
    bullets: [
      "Created and launched a comprehensive network security dashboard that reduced incident response time by 35% through real-time data visualization and advanced filtering capabilities, processing 1M+ security events daily.",
      "Incorporated the library into projects developed with Polymer.js, Angular 2, React, and Vue 1, enhancing data visualization across diverse frameworks and accelerating feature delivery by 25%.",
    ],
  },
  {
    title: "JavaScript Developer",
    company: "Datis Pars Java Solutions Co",
    location: "Germany (Remote)",
    dates: "July 2015 - December 2016",
    bullets: [
      "Engineered a scalable security monitoring system that processed 2M+ daily events, reducing false positives by 40% and improving threat detection accuracy by 30%.",
      "Architected and deployed cross-framework visualization components that reduced development time by 35% and improved data rendering performance by 50% across multiple platforms.",
    ],
  },
];

const skills = [
  ["Languages", "JavaScript (ES6+), TypeScript, HTML5, CSS3, SCSS, PHP"],
  ["Frameworks & Libraries", "React, Next.js, Vue.js, Angular, Polymer.js"],
  ["UI & UX", "Responsive & Mobile-first Design, Semantic HTML, Accessibility (WCAG), Design Systems, Material Design, PWA"],
  ["Build Tools & Workflow", "Webpack, Vite, Git, CI/CD, Docker, Kubernetes"],
  ["Testing & Debugging", "Jest, React Testing Library, Karma, Jasmine, Chrome DevTools, Cross-browser Testing"],
  ["APIs & Real-time", "RESTful APIs, WebSockets"],
  ["Blockchain", "Solidity, web3.js"],
  ["AI-Assisted Development", "GitHub Copilot, ChatGPT, Claude, Prompt Engineering for coding and debugging"],
];

export default function Root() {
  return (
    <div className="container" style={{ maxWidth: "800px", margin: "0 auto", padding: "20px", backgroundColor: "#ffffff", color: COLOR_TEXT }}>
      <header className="section" style={{ marginBottom: "20px", paddingBottom: "12px", borderBottom: `2px solid ${COLOR_PRIMARY}` }}>
        <h1 style={{ fontSize: "28px", fontWeight: 700, color: COLOR_PRIMARY, letterSpacing: "0.5px", marginBottom: "4px" }}>HOSSEIN KHAN BEIGI</h1>
        <div style={{ fontSize: "15px", fontWeight: 500, color: COLOR_PRIMARY, marginBottom: "6px" }}>Software Engineer (Frontend)</div>
        <div style={{ fontSize: "13px", color: COLOR_MUTED }}>
          Tehran, Iran &nbsp;|&nbsp; hoseinkhanbeigi@gmail.com &nbsp;|&nbsp; +989123979838
        </div>
      </header>

      <section className="section" style={{ marginBottom: "20px" }}>
        <h2 style={sectionTitle}>Professional Summary</h2>
        <p style={{ fontSize: "14px", lineHeight: "1.55" }}>
          Front-end Software Engineer with 10+ years of experience building scalable, responsive, and accessible web applications with JavaScript (ES6+), TypeScript, React, Next.js, and Vue.js. Strong
          in HTML5, CSS3, mobile-first development, design systems, and performance optimization, with hands-on experience in blockchain front-ends using Solidity and web3.js. Delivered 15+ enterprise
          applications, achieving 40% performance improvements through optimized code and modern architecture. Led teams of up to 8 developers, ran code reviews, and maintained 95% code coverage
          through comprehensive testing. Uses AI tools daily for coding and debugging while keeping strong software engineering practices.
        </p>
      </section>

      <section className="section" style={{ marginBottom: "20px" }}>
        <h2 style={sectionTitle}>Professional Experience</h2>
        {experiences.map((job) => (
          <div key={job.company + job.dates} style={{ marginBottom: "14px" }}>
            <div style={{ display: "flex", justifyContent: "space-between", alignItems: "baseline" }}>
              <h3 style={{ fontSize: "15px", fontWeight: 700, color: COLOR_PRIMARY }}>{job.title}</h3>
              <div style={{ fontSize: "13px", fontWeight: 500, color: COLOR_MUTED }}>{job.dates}</div>
            </div>
            <div style={{ display: "flex", justifyContent: "space-between", marginBottom: "6px" }}>
              <div style={{ fontSize: "14px", fontWeight: 500, color: COLOR_TEXT }}>{job.company}</div>
              <div style={{ fontSize: "13px", color: COLOR_MUTED }}>{job.location}</div>
            </div>
            <ul style={{ margin: 0, paddingLeft: "20px", fontSize: "14px", lineHeight: "1.5" }}>
              {job.bullets.map((b) => (
                <li key={b} style={{ marginBottom: "4px" }}>
                  {b}
                </li>
              ))}
            </ul>
          </div>
        ))}
      </section>

      <section className="section" style={{ marginBottom: "20px" }}>
        <h2 style={sectionTitle}>Technical Skills</h2>
        <div style={{ fontSize: "14px", lineHeight: "1.55" }}>
          {skills.map(([label, value]) => (
            <div key={label} style={{ marginBottom: "4px" }}>
              <span style={{ fontWeight: 700, color: COLOR_PRIMARY }}>{label}:</span> {value}
            </div>
          ))}
        </div>
      </section>

      <section className="section">
        <h2 style={sectionTitle}>Education</h2>
        <div style={{ fontSize: "14px", lineHeight: "1.55" }}>
          <div style={{ display: "flex", justifyContent: "space-between" }}>
            <span style={{ fontWeight: 700, color: COLOR_PRIMARY }}>Sharif University of Technology</span>
            <span style={{ fontSize: "13px", fontWeight: 500, color: COLOR_MUTED }}>September 2013 - June 2015</span>
          </div>
          <div>Master of Science in Artificial Intelligence</div>
        </div>
      </section>
    </div>
  );
}

// "I am particularly drawn to Epilot's dedication to minimizing environmental impact through innovative engineering solutions. The company's emphasis on sustainability aligns with my belief that engineering should solve immediate challenges and contribute to a more sustainable and eco-friendly future. The prospect of working with a team that values environmental stewardship excites me because it presents an opportunity to apply my skills toward creating solutions that meet technical requirements and contribute to a greener and more responsible future.";
