
import code_icon from './code-icon.png';
import code_icon_dark from './code-icon-dark.png';
import edu_icon from './edu-icon.png';
import edu_icon_dark from './edu-icon-dark.png';
import project_icon from './project-icon.png';
import project_icon_dark from './project-icon-dark.png';
import vscode from './vscode.png';
import firebase from './firebase.png';
import figma from './figma.png';
import git from './git.png';
import mongodb from './mongodb.png';
import right_arrow_white from './right-arrow-white.png';
import logo from './logo.png';
import logo_dark from './logo_dark.png';
import mail_icon from './mail_icon.png';
import mail_icon_dark from './mail_icon_dark.png';
import download_icon from './download-icon.png';
import hand_icon from './hand-icon.png';
import header_bg_color from './header-bg-color.png';
import moon_icon from './moon_icon.png';
import sun_icon from './sun_icon.png';
import arrow_icon from './arrow-icon.png';
import arrow_icon_dark from './arrow-icon-dark.png';
import menu_black from './menu-black.png';
import menu_white from './menu-white.png';
import close_black from './close-black.png';
import close_white from './close-white.png';
import fronent_icon from './fronent_icon.png';
import fullstack_icon from './fullstack_icon.png';
import api_icon from './api_icon.png';
import database_icon from './database_icon.png';
import right_arrow from './right-arrow.png';
import send_icon from './send-icon.png';
import right_arrow_bold from './right-arrow-bold.png';
import right_arrow_bold_dark from './right-arrow-bold-dark.png';
import gokul from './gokul.png'
import work_1 from './we_chat.png'
import work_2 from './shoesy.png'
import work_3 from './gemini_clone.png'
import work_4 from './money_management.png'
import linkedin_logo from './linkedin_logo.png'
import github_logo from './github_logo.png'
import leetcode_logo from './leetcode_logo.png'
import instagram_logo from './instagram_logo.png'

export const assets = {
    linkedin_logo,
    github_logo,
    leetcode_logo,
    instagram_logo,
    code_icon,
    code_icon_dark,
    edu_icon,
    edu_icon_dark,
    project_icon,
    project_icon_dark,
    vscode,
    firebase,
    figma,
    git,
    mongodb,
    right_arrow_white,
    logo,
    logo_dark,
    mail_icon,
    mail_icon_dark,
    download_icon,
    hand_icon,
    header_bg_color,
    moon_icon,
    sun_icon,
    arrow_icon,
    arrow_icon_dark,
    menu_black,
    menu_white,
    close_black,
    close_white,
    fronent_icon,
    fullstack_icon,
    api_icon,
    database_icon,
    gokul,
    right_arrow,
    send_icon,
    right_arrow_bold,
    right_arrow_bold_dark,
    work_1,
    work_2,
    work_3,
    work_4,
};

export const workData = [
  {
    title: 'WeChat App',
    description: 'A real-time chat interface with clean UI and responsive design.',
    bgImage: assets.work_1,
    link:'https://chat-app-one-kappa-84.vercel.app/'
  },
  {
    title: 'Shoesy eCommerce',
    description: 'Full-stack eCommerce platform with product, cart, and order modules.',
    bgImage: assets.work_2,
    link:' https://shoesy.xyz'
  },
  {
    title: 'Gemini AI Clone',
    description: 'AI chat interface inspired by Google Gemini, built with modern UI.',
    bgImage: assets.work_3 ,
    link:'https://gemini-clone-pearl-nine.vercel.app/'
  },
  {
    title: 'Money Management',
    description: 'Personal finance tracker UI with smooth layout and clean design.',
    bgImage: assets.work_4,
    link:'https://lnkd.in/gWgD9wDp',
  },

];



export const serviceData = [
  {
    icon: assets.fronent_icon,
    title: 'Frontend Development',
    description: 'Responsive and modern UI using React, Tailwind, and TypeScript.',
    link: 'https://react.dev/learn',
  },
  {
    icon: assets.fullstack_icon,
    title: 'Full-Stack Development',
    description: 'Complete web apps using React, Node.js, and MongoDB.',
    link: 'https://www.mongodb.com/mern-stack', 
  },
  {
    icon: assets.api_icon,
    title: 'API & Backend Development',
    description: 'Secure and scalable REST APIs built with Node.js.',
    link: 'https://nodejs.org/en/learn',
  },
  {
    icon: assets.database_icon,
    title: 'MongoDB Database Systems',
    description: 'Schema design, queries, and data management in MongoDB.',
    link: 'https://www.mongodb.com/docs/',
  },
];


export const socialLinks = [
    {
       icon:assets.linkedin_logo,title:'Linkdin',link:'https://www.linkedin.com/in/gokulzeus/' 

    },
    {
        icon:assets.github_logo,title:'Git hub',link:'https://github.com/gokulzeus5'
    },
    {
        icon:assets.leetcode_logo,title:'Leet code',link:'https://leetcode.com/u/gokulzeu5/'
    },
    {
        icon:assets.instagram_logo,title:'Instagram',link:'https://www.instagram.com/gokulzeus5/'
    }
]

export const infoList = [
    { icon: assets.code_icon, iconDark: assets.code_icon_dark, title: 'Languages', description: 'HTML, CSS, JavaScript React Js, Next Js' },
    { icon: assets.edu_icon, iconDark: assets.edu_icon_dark, title: 'Education', description: 'Plus Two ' },
    { icon: assets.project_icon, iconDark: assets.project_icon_dark, title: 'Projects', description: 'Built more than 5 projects' }
];

export const toolsData = [
    assets.vscode, assets.firebase, assets.mongodb, assets.figma, assets.git
];