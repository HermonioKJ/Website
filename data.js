const Roles = {
  developer: { 
    PrimColor: "#0369A1", SecColor: "#E0F2FE", ThrdColor: "#B8D7FF",
    stats: [
      { number: "10+", label: "Projects Built" },
      { number: "3+", label: "Databases Developed" },
      { number: "500+", label: "Real-time IoT Users" },
      { number: "1.5k+", label: "Land Records Managed" },
      { number: "300+", label: "Procurement Docs Tracked" },
      { number: "3", label: "Websites Deployed" },
    ]
  },
  designer: { 
    PrimColor: "#BD364E", SecColor: "#FDF2F8", ThrdColor: "#FFBEE1",
    stats: [
      { number: "100+", label: "Graphics Created" },
      { number: "3", label: "Figma Sites Launched" },
      { number: "5+", label: "Events Produced" },
      { number: "500+", label: "Avg Live Viewers" },
      { number: "100%", label: "On Site Delivery" },
      { number: "3+", label: "National Events Conducted" },
    ]
  },
  "data-analyst": { 
    PrimColor: "#694BA4", SecColor: "#EEF2FF", ThrdColor: "#BCC7EA",
    stats: [
      { number: "30K+", label: "Records Centralized" },
      { number: "94%", label: "Faster Processing on Reports" },
      { number: "100+", label: "Reports Delivered" },
      { number: "6", label: "Hackathons Competed" },
      { number: "Top 6", label: "Nationwide Ranking" },
      { number: "95%+", label: "ML Model Accuracy" },
    ]
  },
    "Default": { 
    PrimColor: "#694BA4", SecColor: "#EEF2FF", ThrdColor: "#BCC7EA",
    stats: [
      { number: "10+", label: "Projects Built" },
      { number: "500+", label: "Real-time IoT Users" },
      { number: "100+", label: "Graphics Created" },
      { number: "100%", label: "On Site Delivery" },
      { number: "6", label: "Hackathons Competed" },
      { number: "30K+", label: "Records Centralized" },
    ]
  }
};

const works =[
  {
  tags: ["developer", "data-analyst"],
  title:"Inclusive Partnership for Agrarian Reform Communities (IPARC) Data Management System ",
  desc:"Centralized 30,000+ rows from 10+ data sheets into one unified platform — reduced data consolidation and validation time from 3 days to 3 hours (94% time reduction), eliminating manual cross-sheet errors",
  features:["Synced sheets for uniform data entry", "Automatic Geocoding & Mapping"],
  picture: [
    "../assets/iparc-1.png",
    "../assets/IPARC-5.png",
    "../assets/iparc-3.png",
    "../assets/iparc4.png",
    "../assets/IPARC-2.png",
],
  technologies: ["GoogleAppScript", "Google Sheets", "Javascript"],
  link:""
},
  {
  tags: ["developer", "data-analyst"],
  title:"Automatic Question Generator Web App",
  desc:"Automated test making based on prescribed or user-defined templates and checking test papers using a camera phone for teachers using Python, KivyMD, OCR, and a custom CNN model completed in under 3 months.",
  features:["Automated question generation", "Test Paper Checking using Phone Camera", "Test"],
  picture: [
    "../assets/quickmark.jpg",
    "../assets/quickmark-1.png",
    "../assets/quickmark-2.png",
    "../assets/quickmark-4.png"
  ],
  technologies: ["Python", "TensorFlow", "KivyMD", "OCR", "Deep Learning"],
  link:"https://github.com/greenshe11/Quick-Mark"
},
  {
  tags: ["data-analyst"],
  title:"Online Procurement Tracking System",
  desc:"Designed dual databases (Regular and SPLIT/Project-based) tracking 300+ procurement documents across 5 offices, with real-time status monitoring from submission to cash release — processing 50+ requests per sheet monthly",
  features:["Automated question generation"],
  picture: [
    "../assets/opts.png",
    "../assets/opts-2.png",
    "../assets/opts-3.png"
  ],
  technologies: ["GoogleAppScript", "Google Sheets", "JavaScript"],
  link:""
  },
  {  
  tags: ["data-analyst", "developer"],
  title:"Automatic Question Generator Web App",
  desc:"Generated multiple-choice and true/false questions automatically from text and image inputs using pre-trained NLP model weights",
  features:["Automated question generation", "Customized question dataset", "OCR Image Scanning", "Context Reading"],
  picture: [
    "../assets/AutomaticQuestionGenerator.png",
    "../assets/AutomaticQuestionGenerator-2.png",
    "../assets/AutomaticQuestionGenerator-3.png"],
  technologies: ["Python", "OCR", "Flask", "Tessaract", "HTML"],
  link:"https://github.com/HermonioKJ/Automatic-Question-Generator"
},
  {  
  tags: ["data-analyst", "developer"],
  title:"Real-Time Pest & Disease Detection — Soursop",
  desc:" Created appropriate dataset and training of YOLOv8 model. Designed a web app detecting soursop pests and diseases in real time, achieving 90%+ detection accuracy.",
  features:["Real time disease detected", "Object detection", "Custom dataset creation", "Transfer Learning"],
  picture: [
    "../assets/Soursop.png",
    "../assets/Soursop-3.png",
    "../assets/Soursop-4.png",
    "../assets/Soursop-5.png",
  ],
  technologies: ["Python", "Flask", "HTML", "TensorFlow", "Javascript"],
  link:"https://github.com/HermonioKJ/Web-App-Soursop-Fruit-Disease-and-Pest-Detector"
},
  {  
  tags: ["data-analyst", "developer"],
  title:"Online Employment E-Payslip",
  desc:"    Designed and deployed a self-service payslip dashboard for 200+ employees, replacing manual payslip distribution with real-time, on-demand access. Implemented a dual-factor lookup (Employee ID + Birthdate) as a lightweight authentication layer, safeguarding sensitive salary data without requiring a full login system.",
  features:["Automated question generation"],
  picture: [
    "../assets/dar.png", 
    "../assets/payslip-1.png", 
    "../assets/payslip-2.png"
  ],
  technologies: ["Office", "Power Apps", "Office List"],
  link:""
}
  ]

const pictures = [
  {
    name: "test",
    url:"../assets/4.png" ,
  },
  {
    name: "test",
    url: "../assets/5.png",
  },
  {
    name: "test",
    url: "../assets/6.png",
  },
    {
    name: "test",
    url: "../assets/7.png",
  },
  {
    name: "test",
    url: "../assets/1.png",
  },
    {
    name: "test",
    url: "../assets/2.png",
  },
      {
    name: "test",
    url: "../assets/3.png",
  }
]

const Awards = [
  {  
  logo: "../assets/hack4gov2.png",
  url:"https://www.facebook.com/Ncertgovph/posts/pfbid02A9h7WM9PhcjSu45U6NYFbmvgbRbv1qxhrnzBwxzTgmaL7h5ziUMDuXVsx8xWnwQPl",
  title:"Hack4Gov2",
  desc:"August 2024",
  image: "../assets/hack4gov2-pic1.png",
  body: "Regional Winner for Team Category and Highest Scorer & MVP for Individual Award"
  },
  {  
  logo: "../assets/isatech.jpg",
  url:"https://www.facebook.com/TheTechnovator/posts/pfbid033wquhLPqHqMpHjMThNLBHf6ust65Edsbwhyt3rv43fssJ82TpTGwM8xqu6dDyzv2l",
  title:"ISATech Society",
  desc:"January 2024",
  image: "../assets/isatech-pic1.jpg",
  body: "Founder & Vice President for the organization focusing on startups and hackathons."
  },
  {  
  logo: "../assets/DAR.png",
  url:"https://www.facebook.com/darregion6/posts/pfbid0a8V2zYbRvFjsGgGPHb9T5MF654f5aLyAPXcqj7RfUUGvcW1ozMPBxE9Mi8nUC9i9l",
  title:"DAR Region VI",
  desc:"January 2024",
  image: "../assets/dar-pic1.jpg",
  body: "Recognized among regional office staff for outstanding collaboration and reliability to team performance."
  },
]

const EXP =[
  {
  title:"Department of Agrarian Reform (DAR) Region VI",
  desc:[
    "Built 3+ internal databases (Office, Google Apps) managing 30,000+ records across 10+ offices",
    "Produced 100+ reports from the CCLOA Interim Eco-System Database — earned Top 6 nationwide for accuracy",
    "Resolved 20+ ICT support requests monthly across hardware, software, and connectivity",],
  address:"Regional IT Specialist | September 5, 2024 - September 30, 2026",
  picture:"../assets/DAR.png",
},
  {
  title:"Mulave Studios",
  desc:[
    "Developed 3 websites for public institutions over 4 months, translating Figma designs into fully functional WordPress sites and landing pages."],
  address:"Wordpress Developer | August 1, 2024 - October 30, 2024",
  picture:"../assets/mulave.png",
},
  {
  title:"INMASS Electronics Supply and Services",
  desc:[
    "Developed an Android app, Quickmark, automating test making based on prescribed or user-defined templates and checking test papers using a camera phone for teachers using Python, KivyMD, OCR, and a custom CNN model completed in under 3 months."
 ,"Managed through weekly meetings with the developers throughout the full development lifecycle of 3 months."],
  address:"Software Engineer | February 1, 2024 - April 30, 2024",
  picture:"../assets/inmass.png",
},
  ]

const data = { Roles, 
  works: works.map((work, index) => ({...work, ID : index + 1})),
  pictures: pictures.map((pic, index) => ({...pic, ID: index + 1})),
  Awards,
  EXP: EXP.map((exp, index) => ({...exp, ID : index + 1})),
};

export default data;