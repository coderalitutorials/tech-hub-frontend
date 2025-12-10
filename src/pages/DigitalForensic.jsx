import React from 'react';
import { motion } from 'framer-motion';
import { User, Clock, ExternalLink, PlayCircle, Shield, Fingerprint, AlertTriangle } from 'lucide-react';

const syllabusData = [
  {
    week: "Week 1",
    title: "Introduction to Digital Forensics and Cyber Security",
    days: [
      "Day 1: Course Overview and Introduction: Introduction to direction targets and shape, Overview of virtual forensics and its importance, Introduction to key ideas in cyber security",
      "Day 2: The Forensic Process: Detailed explanation of the forensic procedure, Phases of digital forensics: Collection, Examination, Analysis, and Reporting",
      "Day 3: Basics of Cyber Security: Introduction to cyber protection standards (CIA triad), Types of cyber threats: malware, phishing, and many others",
      "Day 4: Security Tools and Technologies: Overview of forensic tools (e.G., EnCase, FTK), Introduction to protection equipment (e.G., firewalls, IDS/IPS)",
      "Day 5: Hands-On Lab: Getting started out with forensic and security gear, Basic physical activities the usage of tools and software"
    ]
  },
  {
    week: "Week 2",
    title: "Evidence Collection and Preservation",
    days: [
      "Day 1: Evidence Collection Procedures: Techniques for virtual proof series, Best practices for disk imaging and stay records seize",
      "Day 2: Legal Aspects of Evidence Collection: Chain of custody and criminal considerations, Documentation and reporting necessities",
      "Day 3: Preservation Techniques: Methods for making sure evidence integrity, Best practices for proof storage and handling",
      "Day 4: Hands-On Lab: Practical physical games on evidence collection, Using equipment to create disk pix and capture live information",
      "Day 5: Hands-On Lab: Practical sporting events on evidence upkeep, Implementing garage solutions and maintaining chain of custody"
    ]
  },
  {
    week: "Week 3",
    title: "Disk and File System Forensics",
    days: [
      "Day 1: Understanding File Systems: Overview of NTFS, FAT, EXT document structures, Structure and metadata of file systems",
      "Day 2: File System Analysis Techniques: Methods for analyzing document structures, Identifying and improving deleted documents",
      "Day 3: Data Recovery Techniques: Advanced strategies for file healing, Tools and techniques for statistics recuperation",
      "Day 4: Hands-On Lab: Practical physical activities in document gadget evaluation, Recovering deleted documents and inspecting record device systems",
      "Day 5: Hands-On Lab: Advanced information healing physical games, Working with forensic software to investigate report structures"
    ]
  },
  {
    week: "Week 4",
    title: "Network Forensics",
    days: [
      "Day 1: Introduction to Network Forensics: Capturing and studying network site visitors, Identifying network-based totally attacks",
      "Day 2: Network Analysis Tools: Overview of community forensic gear (e.G., Wireshark), Setup and configuration of network evaluation tools",
      "Day 3: Analyzing Network Traffic: Techniques for reading captured community visitors, Identifying common network attacks (e.G., DoS, DDoS)",
      "Day 4: Hands-On Lab: Practical sports in capturing and analyzing network visitors, Using equipment like Wireshark for community forensics",
      "Day 5: Hands-On Lab: Advanced network traffic analysis, Simulated community assault situations and investigation"
    ]
  },
  {
    week: "Week 5",
    title: "Incident Response Basics",
    days: [
      "Day 1: Introduction to Incident Response: Overview of the incident reaction system, Phases: Preparation, Detection, Containment, Eradication, Recovery, Lessons Learned",
      "Day 2: Incident Response Planning: Developing an incident response plan, Roles and obligations in incident reaction",
      "Day 3: Incident Detection and Containment: Techniques for detecting safety incidents, Methods for containing and managing incidents",
      "Day 4: Hands-on lab: Simulated incident reaction situations, Practice in detection and containment",
      "Day 5: Hands-on lab: Practical sporting activities in incident response making plans and execution"
    ]
  },
  {
    week: "Week 6",
    title: "Incident Response Execution",
    days: [
      "Day 1: Eradication and Recovery: Techniques for eradication of threats, Methods for system recovery and validation",
      "Day 2: Post-Incident Analysis: Conducting put up-incident reviews, Documenting classes discovered and improvements",
      "Day 3: Incident Reporting: Best practices for reporting and documenting incidents, Communication strategies with stakeholders",
      "Day 4: Hands-on lab: Practical exercises in eradication and recuperation, Simulated restoration scenarios",
      "Day 5: Hands-on lab: Post-incident evaluation and reporting physical activities, Finalizing incident response documentation"
    ]
  },
  {
    week: "Week 7",
    title: "Legal Framework and Ethical Considerations",
    days: [
      "Day 1: Legal Framework for Digital Forensics: Overview of legal guidelines and policies (e.G., GDPR, CCPA, CFAA), Legal issues in evidence admissibility",
      "Day 2: Ethical Issues in Digital Forensics: Ethical concerns in investigations, Professional behavior and ethics",
      "Day 3: Case Study Review: Analysis of real-world instances concerning legal and ethical troubles, Discussion of case results and lessons learned",
      "Day 4: Hands-On Lab: Practical sports associated with prison and moral factors, Role-gambling eventualities to recognize legal implications",
      "Day 5: Hands-On Lab: Ethical selection-making scenarios, Discussing and reviewing case study findings"
    ]
  },
  {
    week: "Week 8",
    title: "Advanced Forensic Techniques",
    days: [
      "Day 1: Mobile Device Forensics: Techniques for studying mobile devices, Tools and methods for records extraction from cellular gadgets",
      "Day 2: Cloud Forensics: Challenges in cloud data analysis, Techniques for accessing and analyzing cloud-primarily based information",
      "Day 3: Advanced Forensic Tools: Introduction to advanced forensic tools and strategies, Overview of rising technologies in virtual forensics",
      "Day 4: Hands-On Lab: Practical physical games in cellular device forensics, Extracting and studying data from cellular gadgets",
      "Day 5: Hands-On Lab: Practical physical games in cloud forensics, Analyzing cloud-primarily based facts and the use of forensic gear"
    ]
  },
  {
    week: "Week 9",
    title: "Emerging Threats and Trends",
    days: [
      "Day 1: Emerging Cyber Threats: Overview of modern-day and rising cyber threats (e.G., ransomware, APTs), Analysis of latest cyber incidents",
      "Day 2: Impact of New Technologies: How new technology affect virtual forensics and security, Trends in forensic tools and techniques",
      "Day 3: Threat Intelligence: Gathering and reading danger intelligence, Using risk intelligence to beautify protection posture",
      "Day 4: Hands-On Lab: Practical sports on studying rising threats, Using hazard intelligence gear and assets",
      "Day 5: Hands-On Lab: Advanced simulations regarding new cyber threats, Practical evaluation of new cyber incidents"
    ]
  },
  {
    week: "Week 10",
    title: "Review and Assessment",
    days: [
      "Day 1: Comprehensive Review: Review of key ideas and strategies covered within the route, Discussion and rationalization of hard subjects",
      "Day 2: Practical Assessments: Quizzes and lab reports assessing expertise and capabilities, Feedback on evaluation performance",
      "Day 3: Final Project Kickoff: Introduction to the very last project: scope, requirements, and expectations, Planning and education for the very last mission",
      "Day 4: Project Development: Work on very last challenge: applying forensic and protection strategies, Guidance and aid from teachers",
      "Day 5: Project Development: Continue operating at the final task, Prepare for very final displays and reviews"
    ]
  },
  {
    week: "Week 11",
    title: "Final Project Development and Review",
    days: [
      "Day 1: Final Project Work: Continue and finalize the very last project",
      "Day 2: Final Project Work: Implement forensic and security strategies inside the challenge",
      "Day 3: Project Review and Refinement: Peer assessment of final projects",
      "Day 4: Project Review and Refinement: Instructor remarks and refinement",
      "Day 5: Final Project Presentation Preparation: Preparing displays of final initiatives, Rehearsing and refining presentation skills"
    ]
  },
  {
    week: "Week 12",
    title: "Course Wrap-Up and Final Exam",
    days: [
      "Day 1: Final Project Presentations: Students gift their final tasks, Q&A and comments from friends and instructors",
      "Day 2: Course Review: Summary of key learnings and takeaways, Discussion on in addition studying possibilities and career paths",
      "Day 3: Final Exam: Comprehensive exam overlaying all route cloth, Evaluation and remarks",
      "Day 4: Certification and Wrap-Up: Distribution of route crowning glory certificate, Final comments and route conclusion",
      "Day 5: Career Guidance and Networking: Career steerage and possibilities in digital forensics and cyber protection, Networking opportunities with industry professionals"
    ]
  }
];

const referenceLinks = [
  "https://youtu.be/JfvHzsexnmc?si=68KWrdbDoJZh-BtY",
  "https://youtu.be/jEJYXu59ecQ?si=NVGwOLyfPolTWVL3",
  "https://youtu.be/VGuiiFJVqjc?si=F9z4BOLSvlBrvi3i"
];

export default function DigitalForensic() {
  return (
    <>
      {/* HERO */}
      <motion.section
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        className="bg-linear-to-br from-red-900 via-black to-red-800 text-white py-24 text-center"
      >
        <h1 className="text-5xl md:text-5xl font-extrabold leading-tight">
          DIGITAL FORENSIC <br />
          <span className="text-red-500">& CYBER SECURITY</span>
        </h1>
        <p className="mt-6 text-xl md:text-2xl font-light opacity-90">
          Become a Certified Cyber Forensic Expert in Just 3 Months
        </p>
        <Shield className="w-24 h-24 mx-auto mt-8 text-red-500 animate-pulse" />
      </motion.section>

      {/* COURSE INFO */}
      <section className="py-16 bg-linear-to-b from-black to-gray-900 text-white">
        <div className="max-w-6xl mx-auto px-6 text-center">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">COURSE CONTENT / LESSON PLAN</h2>
          <p className="text-3xl font-bold text-red-500">Course Title: Digital Forensic & Cyber Security</p>
          <p className="text-xl mt-6 flex items-center justify-center gap-3">
            <Clock className="w-8 h-8 text-red-500" />
            Duration: <span className="font-bold text-red-500">3 Months</span>
          </p>
        </div>
      </section>

      {/* TRAINER */}
      <section className="py-16 bg-black">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <motion.div
            whileHover={{ scale: 1.05 }}
            className="inline-flex flex-col md:flex-row items-center gap-8 bg-linear-to-r from-red-800 to-red-700 text-white p-12 rounded-3xl shadow-2xl border-4 border-red-600"
          >
            <Fingerprint className="w-24 h-24 text-red-400" />
            <div className="text-center md:text-left">
              <h3 className="text-2xl font-bold">Trainer Name</h3>
              <p className="text-4xl font-extrabold mt-2">Engr. Hassan Raza</p>
              <p className="text-lg opacity-90 mt-2">Certified Ethical Hacker | Digital Forensics Expert | 12+ Years Exp</p>
            </div>
          </motion.div>
        </div>
      </section>

      {/* SYLLABUS - HAR WEEK MEIN BILKUL 5 DIN HI */}
      <section className="py-20 bg-gray-900">
        <div className="max-w-7xl mx-auto px-6 space-y-14">
          {syllabusData.map((week, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, x: -100 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              className="bg-linear-to-r from-gray-800 to-black rounded-3xl shadow-2xl overflow-hidden border-2 border-red-900 hover:border-red-500 transition-all"
            >
              <div className="bg-linear-to-r from-red-700 to-red-600 text-white p-8">
                <h3 className="text-3xl font-extrabold">{week.week}</h3>
                <h4 className="text-2xl font-bold mt-2">{week.title}</h4>
              </div>
              <div className="p-8 grid grid-cols-1 md:grid-cols-2 gap-6">
                {week.days.map((day, i) => (
                  <div key={i} className="flex gap-5 bg-gray-800/60 p-6 rounded-2xl border border-red-900/40 hover:bg-red-950/30 hover:border-red-500 transition-all duration-300">
                    <AlertTriangle className="w-8 h-8 text-red-500 hrink-0 mt-1" />
                    <div>
                      <span className="text-red-400 font-bold text-lg">{day.substring(0, 5)}</span>
                      <p className="text-gray-200 leading-relaxed mt-1">
                        {day.substring(6)}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </motion.div>
          ))}
        </div>
      </section>

      {/* REFERENCE LINKS */}
      <section className="py-20 bg-black">
        <div className="max-w-5xl mx-auto px-6">
          <h2 className="text-4xl md:text-5xl font-extrabold text-center mb-16 text-red-500">Reference Links</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
            {referenceLinks.map((link, i) => (
              <motion.a
                key={i}
                href={link}
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ scale: 1.1, y: -10 }}
                className="bg-linear-to-br from-red-800 to-red-900 text-white p-12 rounded-3xl shadow-2xl text-center hover:shadow-red-600/60 transition-all border-2 border-red-700"
              >
                <PlayCircle className="w-20 h-20 mx-auto mb-4" />
                <p className="font-bold text-xl">Video {i + 1}</p>
                <ExternalLink className="w-8 h-8 mx-auto mt-6" />
              </motion.a>
            ))}
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="bg-gray-950 text-white py-16 text-center text-xl font-bold">
        <p>
          2024 © Copyright <span className="text-red-500">TECH-HUB</span>
          <br />
          And Design By <a href="https://jakba.com" className="text-red-400 hover:underline">Jakba.com</a>
        </p>
      </footer>
    </>
  );
}