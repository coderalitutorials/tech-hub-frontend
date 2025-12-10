// src/pages/CyberSecurity.jsx
import React from 'react';
import { motion } from 'framer-motion';
import { Shield, Clock, ExternalLink, PlayCircle, AlertTriangle, Terminal } from 'lucide-react';

const syllabusData = [
  { week: "Week 1", title: "Introduction to Cyber Security", days: [
    "Day 1: Cyber Security Fundamentals: Introduction to Cybersecurity - concepts and history, the need for it",
    "Day 2: Threats and Vulnerabilities: The properties of threats and vulnerabilities of different kinds and how they are used to attack systems",
    "Day 3: Cyber Security Terminology: Key Terms and Jargon in Cyber Security",
    "Day 4: Security Policies and Procedures: Basics in the writing and implementation of security policies",
    "Day 5: Lab: Basic Network Security Hands-on Lab for Understanding Basic Technical Knowledge of the Network Security Principles"
  ]},
  { week: "Week 2", title: "Ethical Hacking Basics (CEH)", days: [
    "Day 6: Overview of Ethical Hacking: This paper gives a general outlook on the principles and approaches used in ethical hacking",
    "Day 7: Reconnaissance Techniques: Learning footprinting and reconnaissance techniques",
    "Day 8: Scanning Networks: Network scanning techniques and tools",
    "Day 9: Enumeration: Techniques for enumerating information about systems and networks",
    "Day 10: Lab: Reconnaissance and Scanning This set of practical exercises on reconnaissance and scanning"
  ]},
  { week: "Week 3", title: "System Hacking (CEH)", days: [
    "Day 11: System Hacking Overview: Introduction to concepts and methodologies related to system hacking",
    "Day 12: Password hacking: methods and instruments used in the cracking of passwords",
    "Day 13: Malware Threats: Various malware types and their damages",
    "Day 14: Sniffing: Various techniques for capturing and analyzing network traffic",
    "Day 15: System Hacking Techniques lab: Hands-on Lab on System Hacking and Sniffing"
  ]},
  { week: "Week 4", title: "Web Application Security (CEH)", days: [
    "Day 16: Web Application Vulnerabilities: This section provides common web application vulnerabilities",
    "Day 17: SQL injection: comprehend SQL injection assault and lessening methodologies",
    "Day 18: Cross-Site Scripting: Detection of XSS and mitigation technique",
    "Day 19: Session Hijacking: Methods of Session Hijacking and Preventive Measures",
    "Day 20: Hands-on Lab: Testing Web Application Security"
  ]},
  { week: "Week 5", title: "Wireless Network Security (CEH)", days: [
    "Day 21: Wireless Network Basics: Concepts of wireless networks and security concerns",
    "Day 22: Wireless Encryption: Understanding the various encryption protocols used to secure wireless transmission",
    "Day 23: Wireless Attacks: In the overview of the various attacks against wireless networks",
    "Day 24: Wireless Network Security: Best practices for securing wireless networks",
    "Day 25: Wireless Network Security Laboratory Work: Practical exercise on wireless attack & defense"
  ]},
  { week: "Week 6", title: "Cryptography", days: [
    "Day 26: Introduction to Cryptography: Understanding cryptographic principles and algorithms",
    "Day 27: Symmetric vs. Asymmetric: Be able to differentiate symmetric and asymmetric encryption",
    "Day 28: Hashing: Hashing Details of hashing algorithms and how they are applied",
    "Day 29: Digital Signatures: Digital signature and its significance in security",
    "Day 30: Cryptography Techniques: Hands-on lab for implementation and understanding"
  ]},
  { week: "Week 7", title: "Introduction to Computer Hacking Forensics (CHFI)", days: [
    "Day 31: Forensics Fundamentals: Overview of the principles of computer forensics and processes",
    "Day 32: Digital Evidence: Types of digital evidence and its value",
    "Day 33: Incident Response: Incident response and management steps",
    "Day 34: Forensic Tools: Overview of computer forensic tools",
    "Day 35: Digital Forensics: Exercises on collection and analysis of digital evidence"
  ]},
  { week: "Week 8", title: "Forensic Investigation Process (CHFI)", days: [
    "Day 36: Investigation Process: Steps in a forensic investigation process",
    "Day 37: Acquisition: Data acquisition techniques from digital devices",
    "Day 38: Data Analysis: Methods for the analysis of acquired data",
    "Day 39: Report Writing: Best practices when reporting forensic findings",
    "Day 40: Forensic Investigation Lab: Hands-on lab on how to conduct a forensic investigation"
  ]},
  { week: "Week 9", title: "Network Forensics (CHFI)", days: [
    "Day 41: Introduction to Network Forensics: Basics of network forensics and why it is important",
    "Day 42: Network Traffic Analysis: Capturing and analyzing network traffic techniques",
    "Day 43: Intrusion Detection: Intrusion detection techniques and methods",
    "Day 44: Malware Analysis: Methods for analyzing malware captured in network traffic",
    "Day 45: Lab: Network Forensics: Practical exercises on network traffic analysis"
  ]},
  { week: "Week 10", title: "Mobile Forensics (CHFI)", days: [
    "Day 46: Introduction to Mobile Forensics: Fundamentals of Mobile Forensic and Its Challenges",
    "Day 47: Mobile Device Data Acquisition: Techniques used during the acquisition of data from a mobile device",
    "Day 48: Mobile Data Analysis: Methods used for the analysis of data obtained from a mobile device",
    "Day 49: Mobile Forensic Tools: Overview of Used Tools in Mobile Forensics",
    "Day 50: Mobile Forensics Lab: Hands-on lab in the acquisition and analysis of mobile device data"
  ]},
  { week: "Week 11", title: "Cloud Forensics (CHFI)", days: [
    "Day 51: Introduction to Cloud Forensics: Basically, cloud forensics and why it is important",
    "Day 52: Cloud Computing Fundamentals: Concepts of cloud computing",
    "Day 53: Data Acquisition in Cloud: Methods of data acquisition from cloud environments",
    "Day 54: Cloud Data Analysis: Techniques to analyze data extracted from cloud environments",
    "Day 55: Cloud Forensics Lab: Hands-on activities on cloud data extraction and analysis"
  ]},
  { week: "Week 12", title: "Final Project and Review", days: [
    "Day 56: FINAL Project Planning: Setting up and structuring the final project",
    "Day 57: Project Development: Development of the final project using CEH + CHFI skills",
    "Day 58: Project Development: Further development, testing and debugging",
    "Day 59: Project Finalization: Finalization of the project",
    "Day 60: Presentation and Evaluation: Final presentation, feedback, and certification"
  ]}
];

const referenceLinks = [
  "https://youtu.be/inWWhr5tnEA?si=BQtcxB7Ak6QtRHqX",
  "https://youtu.be/rz0RL4Xue-A?si=Cj6iWJ8JXuS4JK9s",
  "https://youtu.be/vJTGfxn2U6Y?si=4649EWBMb4FxLVlz"
];

export default function CyberSecurity() {
  return (
    <>
      {/* HERO - RED HACKER THEME */}
      <motion.section
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        className="bg-linear-to-br from-red-950 via-black to-red-900 text-white py-24 text-center"
      >
        <h1 className="text-5xl md:text-5xl font-extrabold leading-tight">
          CYBER SECURITY <br />
          <span className="text-red-500">(CEH + CHFI)</span>
        </h1>
        <p className="mt-6 text-xl md:text-2xl font-light opacity-90">
          Become a Certified Ethical Hacker & Forensic Investigator in 3 Months
        </p>
        <Terminal className="w-28 h-28 mx-auto mt-8 text-red-500 animate-pulse" />
      </motion.section>

      {/* COURSE INFO */}
      <section className="py-16 bg-linear-to-b from-black to-gray-900 text-white">
        <div className="max-w-6xl mx-auto px-6 text-center">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">COURSE CONTENT / LESSON PLAN</h2>
          <p className="text-3xl font-bold text-red-500">Course Title: Cyber Security (CEH + CHFI)</p>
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
            className="inline-flex flex-col md:flex-row items-center gap-8 bg-linear-to-r from-red-900 to-red-800 text-white p-12 rounded-3xl shadow-2xl border-4 border-red-700"
          >
            <Shield className="w-24 h-24 text-red-400" />
            <div className="text-center md:text-left">
              <h3 className="text-2xl font-bold">Trainer Name</h3>
              <p className="text-4xl font-extrabold mt-2">Sir Bilal Ahmed</p>
              <p className="text-lg opacity-90 mt-2">CEH | CHFI | OSCP | 15+ Years in Cyber Security</p>
            </div>
          </motion.div>
        </div>
      </section>

      {/* SYLLABUS */}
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
              <div className="bg-linear-to-r from-red-800 to-red-700 text-white p-8">
                <h3 className="text-3xl font-extrabold">{week.week}</h3>
                <h4 className="text-2xl font-bold mt-2">{week.title}</h4>
              </div>
              <div className="p-8 grid grid-cols-1 md:grid-cols-2 gap-6">
                {week.days.map((day, i) => (
                  <div key={i} className="flex gap-5 bg-gray-800/70 p-6 rounded-2xl border border-red-900/50 hover:bg-red-950/40 hover:border-red-500 transition-all duration-300">
                    <AlertTriangle className="w-8 h-8 text-red-500 shrink-0 mt-1" />
                    <div>
                      <span className="text-red-400 font-bold text-lg">{day.substring(0, day.indexOf(':'))}</span>
                      <p className="text-gray-200 leading-relaxed mt-1">
                        {day.substring(day.indexOf(':') + 1)}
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
                className="bg-linear-to-br from-red-900 to-red-800 text-white p-12 rounded-3xl shadow-2xl text-center hover:shadow-red-600/70 transition-all border-2 border-red-700"
              >
                <PlayCircle className="w-20 h-20 mx-auto mb-4" />
                <p className="font-bold text-xl">CEH/CHFI Video {i + 1}</p>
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