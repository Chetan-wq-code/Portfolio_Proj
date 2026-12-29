import skillCategories from './SkillsData';
import projects from './ProjectData';

const resumeData = {
  name: 'Chetan Devalatkar',
  title: 'Full-Stack Developer | MERN Specialist',
  location: 'Belagavi, Karnataka',
  email: 'ckdevalatkar@gmail.com',
  pdfUrl: '/resume.pdf',
  links: [
    {
      label: 'GitHub',
      url: 'https://github.com/Chetan-wq-code/',
      display: 'github.com/Chetan-wq-code',
    },
    {
      label: 'LinkedIn',
      url: 'https://www.linkedin.com/in/chetan-devalatkar-728213254/',
      display: 'linkedin.com/in/chetan-devalatkar',
    },
  ],
  summary:
    'Computer Science Engineering student passionate about building scalable web applications with the MERN stack. Focused on creating seamless user experiences, strengthening Data Structures & Algorithms (DSA), refining UI/UX designs, and exploring cloud scalability with AWS.',
  experience: [
    {
      role: 'ReactJS Development Intern',
      company: 'Kodbud',
      period: 'Present',
      highlights: [
        'Build data-driven React applications with a focus on clean architecture and seamless user experiences.',
        'Developed API-driven web apps such as Quiz Master featuring category selection and real-time feedback.',
      ],
    },
  ],
  education: [
    {
      program: 'Computer Science Engineering',
      institution: 'Jain College Of Engineering, Belagavi',
      status: 'Currently Pursuing',
    },
  ],
  skills: skillCategories,
  projects: projects.slice(0, 4),
  interests: [
    'Data Structures & Algorithms (DSA)',
    'UI/UX Design',
    'Cloud Scalability (AWS)',
  ],
  languages: ['English', 'Hindi', 'Kannada', 'Marathi'],
};

export default resumeData;
