export const projects = [
  {
    id: 1,
    title: "Companion AI",
    description:
      "An agentic AI-powered chatbot designed to engage in meaningful, context-aware conversations by leveraging agents and Retrieval-Augmented Generation (RAG) pipelines. Built using LangGraph as the core framework, it orchestrates multi-agent workflows for complex reasoning and dynamic task execution. The system integrates LangChain for memory and tool management, along with tools like Ollama for local language model inference, enabling accurate, personalized, and responsive interactions suitable for a wide range of use cases.",
    image: "images/companionai.jfif",
    sourceCode: "https://github.com/Fazle-hasan/CompanionAI",
  },
  {
    id: 2,
    title: "Plant Disease Detection System",
    description:
      "A research-driven plant disease detection system using Convolutional Neural Networks (CNNs) to classify leaves as healthy or diseased. Evaluated across 8–10 model architectures, the final design employs five convolutional and max-pooling layers with two fully connected layers, achieving 95.5% accuracy. The system generalizes well on unseen data and provides treatment recommendations, showcasing its potential as an AI-powered solution for precision agriculture and early plant health diagnostics.",
    image: "images/plant.png",
    sourceCode: "https://github.com/Fazle-hasan/Plant_Disease_Detection_System",
  },
  {
    id: 3,
    title: "Gov AI",
    description:
      "Built a government-focused AI chatbot that provides accurate, real-time answers related to public schemes and services. Implemented guardrails to reduce hallucinations, added profanity filtering, and optimized queries to enhance performance and relevance.",
    image: "images/gov1.png",
    sourceCode: null,
  },
  {
    id: 4,
    title: "Pehenawa AI",
    description:
      "Fine-tuned a multimodal model to answer queries about traditional Indian attires based on image inputs. Enabled fashion recommendation and visual understanding capabilities by integrating image and text features for accurate responses.",
    image: "images/Fast_paligemma_gif.gif",
    sourceCode: null,
  },
  {
    id: 5,
    title: "Object Measurement Using OpenCV",
    description:
      "The entire project is built to measure the dimensions of any object like a Book, USB, Phone, etc. by using OpenCV and Aruco Marker in a very simple and easy manner. The project is divided into two parts: First, we detect the object using several CNNs and after that, we use canny edge detection techniques by OpenCV for measuring the dimension of an object.",
    image: "images/mesure.jpg",
    sourceCode: "https://github.com/Fazle-hasan/Object-Measurement-using-OpenCV",
  },
  {
    id: 6,
    title: "Short Straddle on BankNifty",
    description:
      "It is a trading bot that trades in the stock market, we retrieve real-time data from Alice blue brokerage house using the API and after getting the data first we apply some filtering on the data then our model trades in the stock market.",
    image: "images/trad.jpg",
    sourceCode: "https://github.com/Fazle-hasan/Short_Straddle_BankNifty",
  },
  {
    id: 7,
    title: "Bulk Message Sender Using Image",
    description:
      "An OCR-powered automation system that extracts phone numbers from images using Optical Character Recognition (OCR) techniques and automatically sends WhatsApp messages to the extracted numbers. The system leverages the Selenium library to handle WhatsApp Web automation, enabling seamless communication without manual intervention. This project demonstrates the integration of image processing with browser automation for efficient and scalable messaging workflows.",
    image: "images/msg.png",
    sourceCode: null,
  },
  {
    id: 8,
    title: "Motorcycle Helmet Detection",
    description:
      "A computer vision-based system designed to detect whether a bike rider is wearing a helmet or not. If a rider is found without a helmet, the system captures a photograph, extracts the bike's number plate using OCR techniques, and stores the information in an SQL database for further processing, such as sending a warning message. This project combines real-time object detection with automated data extraction and storage to support traffic safety enforcement.",
    image: "images/hel.jpg",
    sourceCode: null,
  },
];

export const skills = {
  languages: ["C", "Python"],
  generativeAI: [
    "Ollama",
    "GPT (OpenAI and Azure OpenAI)",
    "LangChain",
    "LlamaIndex",
    "Hugging Face (Transformers)",
  ],
  technologies: [
    "FastAPI",
    "AWS",
    "Git",
    "Docker basics",
    "Machine Learning",
    "Deep Learning",
    "Natural Language Processing",
    "Computer Vision",
    "Amazon Alexa Skills",
    "Algorithmic Trading",
  ],
  database: ["Qdrant", "MySQL"],
};

export const certifications = [
  { title: "LLM Zoomcamp Certification", issuer: "DataTalks.Club, Online" },
  {
    title: "AWS Cloud Technical Essentials",
    issuer: "Amazon Web Services, Online",
  },
  {
    title: "Generative AI with Large Language Models",
    issuer: "DeepLearning.AI, Online",
  },
  { title: "Crash Course on Python", issuer: "Google, Online" },
  {
    title: "Career Edge - Knockdown the Lockdown",
    issuer: "TCS iON, Online",
  },
  {
    title: "Introduction to Deep Learning in Python",
    issuer: "DataCamp, Online",
  },
  { title: "Advanced Deep Learning with Keras", issuer: "DataCamp, Online" },
  { title: "Python Deep Learning Track", issuer: "DataCamp, Online" },
];

export const awards = [
  { title: "Spotlight Award", issuer: "Jio, Navi Mumbai, 2024" },
  {
    title:
      'Copyright for "Smart Health Care Support for Patient Monitoring Using Machine Learning"',
    issuer: "COE High Performance Computing GHRCE, Nagpur, 2023",
  },
];

export const socialLinks = {
  linkedin: "https://www.linkedin.com/in/fazle-hasan/",
  github: "https://github.com/Fazle-hasan",
  email: "fazlehasan110@gmail.com",
};

export const contact = {
  address: "Mominpura, Nagpur, Maharashtra, India",
  phone: "9168921472",
  email: "fazlehasan110@gmail.com",
};
