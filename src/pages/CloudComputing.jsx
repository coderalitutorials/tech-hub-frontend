import React from 'react';
import { motion } from 'framer-motion';
import { User, Clock, ExternalLink, PlayCircle, Cloud, Shield, Database, Cpu } from 'lucide-react';

const syllabusData = [
  { week: "Week 1", title: "Overview of Cloud Computing", days: [
    "Day 1: Overview of Cloud Computing Definition and key standards Benefits and challenges of cloud computing",
    "Day 2: Types of Cloud Services Infrastructure as a Service (IaaS) Platform as a Service (PaaS) Software as a Service (SaaS)",
    "Day 3: Cloud Deployment Models Public, Private, Hybrid Clouds",
    "Day 4: Overview of Major Cloud Providers Comparison of Azure, AWS, and Google Cloud",
    "Day 5: Introduction to Microsoft Azure Azure records and evolution Key offerings and features"
  ]},
  { week: "Week 2", title: "Azure Core Services", days: [
    "Day 1: Azure Portal and Resource Management Navigating the Azure portal Creating and dealing with Azure resources",
    "Day 2: Azure Virtual Machines Creating and configuring VMs Managing VM times",
    "Day 3: Azure Storage Solutions Blob garage, File storage, Queue storage, Table storage",
    "Day 4: Azure Networking Virtual Networks, Load Balancers, VPN Gateway",
    "Day 5: Hands-on Labs Practical sports on VMs, storage, and networking"
  ]},
  { week: "Week 3", title: "Azure Security and Compliance", days: [
    "Day 1: Azure Security Center Introduction and key functions",
    "Day 2: Identity and Access Management Azure Active Directory Role-Based Access Control (RBAC)",
    "Day 3: Data Protection and Encryption Azure Key Vault, Encryption strategies",
    "Day 4: Compliance and Governance Azure Policy, Compliance services",
    "Day 5: Hands-on Labs Practical exercises on safety and compliance"
  ]},
  { week: "Week 4", title: "Azure Monitoring and Management Tools", days: [
    "Day 1: Azure Monitor and Log Analytics Monitoring sources and querying logs",
    "Day 2: Azure Automation and Management Automation scripts, Azure Resource Manager (ARM) templates",
    "Day 3: Azure Cost Management Cost evaluation, budgeting, and optimization",
    "Day 4: Backup and Disaster Recovery Azure Backup, Site Recovery",
    "Day 5: Hands-on Labs Practical sporting events on monitoring and management"
  ]},
  { week: "Week 5", title: "Advanced Azure Services", days: [
    "Day 1: Introduction to App Services Web Apps, Mobile Apps, API Apps",
    "Day 2: Deploying and Managing Web Apps Deployment alternatives, App scaling",
    "Day 3: Azure Functions Serverless computing with Functions",
    "Day 4: Logic Apps and Event Grid Workflow automation, Event-driven architecture",
    "Day 5: Hands-on Labs Practical exercises on App Services"
  ]},
  { week: "Week 6", title: "Azure Data Services", days: [
    "Day 1: Azure SQL Database Creating and coping with SQL databases",
    "Day 2: Cosmos DB Multi-version database service",
    "Day 3: Azure Data Factory Data integration carrier",
    "Day 4: Big Data and Analytics Azure Synapse Analytics, HDInsight",
    "Day 5: Hands-on Labs Practical physical games on data services"
  ]},
  { week: "Week 7", title: "Azure AI and Machine Learning", days: [
    "Day 1: Introduction to Azure AI Overview of AI offerings",
    "Day 2: Cognitive Services Vision, Speech, Language services",
    "Day 3: Azure Machine Learning Building and deploying machine learning models",
    "Day 4: Bot Services Creating intelligent bots",
    "Day 5: Hands-on Labs Practical exercises on AI and machine learning"
  ]},
  { week: "Week 8", title: "Azure DevOps", days: [
    "Day 1: Introduction to DevOps Principles and practices",
    "Day 2: Azure DevOps Services Repos, Pipelines, Boards",
    "Day 3: Continuous Integration and Continuous Deployment (CI/CD) Setting up CI/CD pipelines",
    "Day 4: Infrastructure as Code (IaC) Using ARM templates, Terraform",
    "Day 5: Hands-on Labs Practical exercises on DevOps"
  ]},
  { week: "Week 9-12", title: "Real-world Projects & Certification Preparation", days: [
    "Week 9 Day 1-5: Project 1: Setting Up a Scalable Web Application Design and implementation Documentation and presentation",
    "Week 10 Day 1-5: Project 2: Implementing a Data Pipeline Design and implementation Documentation and presentation",
    "Week 11 Day 1: Overview of Azure Certifications Certification paths and exams",
    "Week 11 Day 2-4: Exam Preparation Reviewing key concepts Practice exams and quizzes",
    "Week 11 Day 5: Study Strategies and Tips Best practices for exam day",
    "Week 12 Day 1-3: Final Assessments Practical exams and projects evaluation",
    "Week 12 Day 4-5: Review and Feedback Reviewing performance and feedback sessions"
  ]}
];

const referenceLinks = [
  "https://youtu.be/YfZ0zk5Zzcw?si=vsong71FnH_2LS-l",
  "https://youtu.be/oPSHs71mTVU?si=IBS55IenzT-1sqGh",
  "https://youtu.be/u58ey6Xeb28?si=3XzFtvwrINfo0GFD"
];

export default function CloudComputing() {
  return (
    <>
      {/* TOP HERO - AZURE BLUE THEME */}
      <motion.section
        initial={{ opacity: 0, y: 50 }}
        animate={{ opacity: 1, y: 0 }}
        className="bg-linear-to-r from-blue-800 to-indigo-700 text-white py-20 text-center"
      >
        <h1 className="text-5xl md:text-5xl font-extrabold">
          Introduction to Cloud Computing <br />
          <span className="text-cyan-300">& Microsoft Azure</span>
        </h1>
        <p className="mt-6 text-xl md:text-2xl font-light opacity-90">
          Become a Certified Azure Professional in Just 3 Months
        </p>
      </motion.section>

      {/* COURSE INFO */}
      <section className="py-12 bg-linear-to-b from-indigo-50 to-white">
        <div className="max-w-6xl mx-auto px-6 text-center">
          <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 0.3 }}>
            <h2 className="text-4xl font-bold text-gray-800 mb-6">COURSE CONTENT / LESSON PLAN</h2>
            <p className="text-3xl text-indigo-700 font-bold">Course Title: Cloud Computing & Microsoft Azure</p>
            <p className="text-xl text-gray-700 mt-4 flex items-center justify-center gap-3">
              <Clock className="w-7 h-7 text-indigo-600" /> Duration: <span className="font-bold text-indigo-700">3 Months</span>
            </p>
          </motion.div>
        </div>
      </section>

      {/* TRAINER BOX */}
      <section className="py-12 bg-white">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <motion.div
            whileHover={{ scale: 1.05 }}
            className="inline-flex items-center gap-8 bg-linear-to-r from-indigo-600 to-blue-600 text-white p-10 rounded-3xl shadow-2xl"
          >
            <User className="w-20 h-20" />
            <div className="text-left">
              <h3 className="text-2xl font-bold">Trainer Name</h3>
              <p className="text-4xl font-extrabold mt-2">Engr. Ahmed Raza</p>
              <p className="text-lg opacity-90">Microsoft Certified Azure Solutions Architect | 10+ Years Exp</p>
            </div>
          </motion.div>
        </div>
      </section>

      {/* SYLLABUS - BEAUTIFUL BOXES */}
      <section className="py-16 bg-gray-50">
        <div className="max-w-7xl mx-auto px-6 space-y-12">
          {syllabusData.map((week, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, x: -100 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.7 }}
              className="bg-white rounded-3xl shadow-2xl overflow-hidden border-2 border-indigo-100 hover:border-indigo-500 transition-all duration-500"
            >
              <div className="bg-linear-to-r from-indigo-600 to-blue-700 text-white p-6 flex justify-between items-center">
                <h3 className="text-3xl font-extrabold">{week.week}</h3>
                <h4 className="text-2xl font-bold">{week.title}</h4>
              </div>
              <div className="p-8 grid grid-cols-1 md:grid-cols-2 gap-6">
                {week.days.map((day, i) => (
                  <div key={i} className="flex gap-5 bg-indigo-50 p-6 rounded-2xl border border-indigo-200 hover:bg-indigo-100 hover:border-indigo-400 transition">
                    <span className="font-bold text-indigo-700 text-lg min-w-24">{day.split(":")[0] || day.split(" ")[0] + " " + day.split(" ")[1]}</span>
                    <p className="text-gray-800 leading-relaxed">
                      {day.includes(":") ? day.split(":").slice(1).join(":") : day}
                    </p>
                  </div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* REFERENCE LINKS */}
      <section className="py-16 bg-white">
        <div className="max-w-5xl mx-auto px-6">
          <h2 className="text-4xl font-extrabold text-center mb-12 text-gray-800">Reference Links</h2>
          <div className="grid md:grid-cols-3 gap-10">
            {referenceLinks.map((link, i) => (
              <motion.a
                key={i}
                href={link}
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ scale: 1.1, rotate: 2 }}
                className="bg-linear-to-br from-indigo-600 to-blue-700 text-white p-10 rounded-3xl shadow-xl text-center hover:shadow-2xl transition-all"
              >
                <PlayCircle className="w-20 h-20 mx-auto mb-4" />
                <p className="font-bold text-xl">Azure Tutorial Video {i + 1}</p>
                <ExternalLink className="w-8 h-8 mx-auto mt-4" />
              </motion.a>
            ))}
          </div>
        </div>
      </section>

      {/* COPYRIGHT */}
      <footer className="bg-gray-900 text-white py-12 text-center text-xl font-bold">
        <p>
          2024 © Copyright <span className="text-cyan-400">TECH-HUB</span>
          <br />
          And Design By <a href="https://jakba.com" className="text-cyan-400 hover:underline">Jakba.com</a>
        </p>
      </footer>
    </>
  );
}