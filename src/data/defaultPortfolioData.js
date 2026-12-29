import skillCategories from '../SkillsData';
import projects from '../ProjectData';
import resumeData from '../ResumeData';

const defaultPortfolioData = {
  profile: {
    brandName: 'CHETAN',
    brandAccent: '.dev',
    name: resumeData.name,
    displayName: 'Chetan',
    title: resumeData.title,
    bio: 'Passionate about building scalable web applications, exploring new technologies, and mastering the art of UI/UX design. Currently interning at Kodbud.',
    avatarUrl: '/profile.jpeg',
  },
  about: {
    sectionLabel: '01.',
    heading: 'About Me',
    paragraphs: [
      "Hello! I'm Chetan, a Computer Science student based in Belagavi. My journey into development started with a curiosity for how things work on the web, which quickly evolved into a passion for the MERN stack.",
      "Currently, I'm sharpening my skills as a ReactJS Development Intern at Kodbud, where I build data-driven applications and focus on creating seamless user experiences.",
      "When I'm not coding, you'll find me diving deep into Data Structures and Algorithms (DSA), refining my UI/UX designs, or exploring cloud scalability with AWS. I love the challenge of mastering both the underlying logic and the modern infrastructure that powers the web today.",
    ],
    cards: [
      {
        icon: '🎓',
        title: 'Education',
        description:
          'Computer Science Engineering Student At Jain College Of Engineering, Belagavi',
      },
      {
        icon: '💻',
        title: 'Current Role',
        description: 'ReactJS Intern @ Kodbud',
      },
      {
        icon: '🎨',
        title: 'Interests',
        description: 'DSA & UI/UX',
      },
      {
        icon: '🌐',
        title: 'Languages',
        description: 'English, Hindi, Kannada, & Marathi',
      },
    ],
  },
  skills: skillCategories,
  projects,
  resume: {
    summary: resumeData.summary,
    experience: resumeData.experience,
    education: resumeData.education,
    interests: resumeData.interests,
    languages: resumeData.languages,
    pdfUrl: resumeData.pdfUrl,
    pdfDataUrl: '',
    pdfFileName: '',
  },
  contact: {
    heading: 'Get In Touch',
    subtitle:
      'Have a project in mind or just want to say hi? My inbox is always open.',
    email: resumeData.email,
    location: 'Belgaum, Karnataka',
    socials: [
      {
        label: 'GitHub',
        shortLabel: 'GH',
        url: 'https://github.com/Chetan-wq-code/',
      },
      {
        label: 'LinkedIn',
        shortLabel: 'LI',
        url: 'https://www.linkedin.com/in/chetan-devalatkar-728213254/',
      },
      {
        label: 'Twitter',
        shortLabel: 'X',
        url: '#',
      },
    ],
  },
  footer: {
    tagline: 'Building the future of the web, one component at a time.',
  },
};

export default defaultPortfolioData;
