import React from 'react';
import { motion } from 'framer-motion';
import { User, Clock, ExternalLink, PlayCircle, Palette, MousePointer, Sparkles } from 'lucide-react';

const syllabusData = [
  {
    week: "Week 1",
    title: "Introduction",
    days: [
      "Day 1: Introduction to UX design: What is UX? Why is it important? Key principles, practices",
      "Day 2: Understanding Users: Basics of user research; how to collect data about users (interviews, surveys etc.)",
      "Day 3: Creating Personas: What are personas and why they are important; Steps to create detailed user personas",
      "Day 4: User Stories and Scenarios: Writing up stories and creating scenarios; How these tools help in understanding user needs",
      "Day 5: Competitive Analysis: Research the competition; Understand the needs and market"
    ]
  },
  {
    week: "Week 2",
    title: "Basics of Wireframing",
    days: [
      "Day 1: Information Architecture: Organizing information effectively; Creating site maps and user flows",
      "Day 2: Basics of Wireframing Introduction to wireframing: Tools and techniques to create wireframes",
      "Day 3: Advanced Wireframing: How to create detailed wireframes; best practice and common mistakes",
      "Day 4: Prototyping Basics: Introduce prototyping, differences between low-fidelity and high-fidelity prototypes",
      "Day 5: Interactive Prototyping: Design interactive prototypes through popular tools like Figma or Sketch"
    ]
  },
  {
    week: "Week 3",
    title: "Principles of UX Design",
    days: [
      "Day 1: Basics of User Interface Design: Principles of user interface design; Elements of user interface design (buttons, icons, etc.)",
      "Day 2: Visual Design Principles: Composition and balance; Visual hierarchy; Effective use of grids and layouts",
      "Day 3: Typography in UX Design: Choice of appropriate fonts; laws and principles of Typography; Accessible Typography",
      "Day 4: Color Theory in UX Design: The basics of color theory; Applying color in design; Color psychology",
      "Day 5: Design Systems and Style Guides Creating Design Systems: Developing a consistent set of design standards and style guides"
    ]
  },
  {
    week: "Week 4",
    title: "Base of Interaction Design",
    days: [
      "Day 1: Introduction to the Base of Interaction Design: Understanding Interaction Design; Principles of Creating Interactive Elements",
      "Day 2: Microinteractions: Designing Small Interactive Elements to Enhance User Experience",
      "Day 3: Mobile UX Design: Best practices in designing mobile user experiences",
      "Day 4: Responsive Design: Creating designs that work on various devices and screen sizes",
      "Day 5: Accessibility in User Experience Design: Making your designs accessible to everyone, including those with disabilities"
    ]
  },
  {
    week: "Week 5",
    title: "Prototyping Techniques",
    days: [
      "Day 1: Advanced Prototyping Techniques: How to use advanced features in Prototyping Tools like Figma or Sketch",
      "Day 2: Design for Different Platforms: Understand the difference in designing on web and mobile",
      "Day 3: Usability Testing with Users: How to Conduct Effective Usability Tests; Methods and Tools",
      "Day 4: Usability Test Results: Analysis Interpretation of results and areas for improvement",
      "Day 5: Iterative Design Process: Give iterations of designs based on user feedback and results of the testing process"
    ]
  },
  {
    week: "Week 6",
    title: "Analytics",
    days: [
      "Day 1: UX Metrics and Analytics: Measurement of the success of UX design by different metrics and analytics tools",
      "Day 2: Project Management for User Experience: Managing UX projects; Tools and techniques for effective project management",
      "Day 3: Collaboration in UX teams: Stakeholder and cross-functional team collaboration",
      "Day 4: Agile UX: Integrating UX design processes into Agile methodologies",
      "Day 5: Presenting UX Work: Best practices for presenting UX designs and findings to stakeholders"
    ]
  },
  {
    week: "Week 7",
    title: "Content",
    days: [
      "Day 1: UX Writing: The writing of effective and user-friendly UX copy",
      "Day 2: Content Strategy in UX: Design a content strategy that correlates with UX goals",
      "Day 3: Design Patterns: Understanding common design patterns in UX and using them effectively",
      "Day 4: Service Design: End-to-end design of the user experience and service blueprints",
      "Day 5: Ethics in UX Design: Understanding ethical considerations and designing responsibly"
    ]
  },
  {
    week: "Week 8",
    title: "Global UX Design",
    days: [
      "Day 1: Global UX Design: Design for Universal Audience; Take into Account Cultural Differences",
      "Day 2: Localization in UX Design: Design adaptation for languages, and cultures",
      "Day 3: Psychology in UX Design: Understanding the psychology behind user behaviour and decision-making",
      "Day 4: Storytelling in UX: Making Use of storytelling techniques while enhancing",
      "Day 5: Future Trends in UX: Tapping into the emerging trends and future directions in UX design"
    ]
  },
  {
    week: "Week 9",
    title: "Portfolio",
    days: [
      "Day 1: How to Build a UX Portfolio: All You Need to Know When It Comes to the Creation and Presentation of a Compelling UX Portfolio",
      "Day 2: Careers in User Experience Design: It talks about the various jobs roles and several career paths possible in UX",
      "Day 3: Networking in UX: Building a professional network within the UX community",
      "Day 4: Preparing for UX Interviews: Tips and best practices for acing UX job interviews",
      "Day 5: Mock Interviews: Participating in mock interviews to gain confidence and feedback"
    ]
  },
  {
    week: "Week 10",
    title: "Advanced UI Design",
    days: [
      "Day 1: Advanced UI Design: This module covers the most advanced principles and techniques of user interface design",
      "Day 2: Designing for Different User Requirements: Covering different user needs regarding accessibility, inclusivity, and diversity",
      "Day 3: A/B Testing: How to understand and run A/B testing for the improvement of UX designs",
      "Day 4: Heuristics Evaluation: Learn to perform heuristic evaluations to help in the identification of usability issues",
      "Day 5: Gathering and using user feedback for continuous design improvement"
    ]
  },
  {
    week: "Week 11",
    title: "Case Studies",
    days: [
      "Day 1: Case studies on UX design: Study and analysis of case studies in the real life of user experience design",
      "Day 2: Data-driven design: A designer makes up their mind on UX through data and analytics",
      "Day 3: Designing for Emerging Technologies: UX design considerations for making experiences for new and emerging technologies, such as AR/VR",
      "Day 4: Transcultural Design: To understand and practice discerning the principles of transcultural design",
      "Day 5: Sustainable UX Design: A set of principles referring to designing for our environment, designing digital products which are environmentally friendly, and sustainable"
    ]
  },
  {
    week: "Week 12",
    title: "Final Project",
    days: [
      "Day 1: Final Project Planning: Plan and outline the final project; define project goals and deliverables",
      "Day 2: Final Project Workday 1: Work on Final Project",
      "Day 3: Final Project Workday 2: Continue working on the final project: Refine designs and prototypes",
      "Day 4: Final Project Review: Final presentations to the class for feedback and critique",
      "Day 5: Course Wrap-Up and Next Step: Review the key learnings; Next steps and career opportunities in UX design"
    ]
  }
];

const referenceLinks = [
  "https://youtu.be/2QQQtiFwXjU?si=y0jyusDvzXCeEO0d",
  "https://youtu.be/SRec90j6lTY?si=MT8H3Q8KpMLd2wI5",
  "https://youtu.be/Q324oRLYhlM?si=hVmxKYz2vlTzB8uV"
];

export default function UiUxDesign() {
  return (
    <>
      {/* HERO SECTION - PURPLE & PINK THEME */}
      <motion.section
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        className="bg-linear-to-br from-purple-900 via-pink-900 to-indigo-900 text-white py-24 text-center"
      >
        <h1 className="text-5xl md:text-5xl font-extrabold leading-tight">
          UI/UX DESIGN <br />
          <span className="text-pink-400">WITH FIGMA & ADOBE XD</span>
        </h1>
        <p className="mt-6 text-xl md:text-2xl font-light opacity-90">
          Become a Professional UI/UX Designer in Just 3 Months
        </p>
        <Palette className="w-24 h-24 mx-auto mt-8 text-pink-400 animate-pulse" />
      </motion.section>

      {/* COURSE INFO */}
      <section className="py-16 bg-linear-to-b from-black to-gray-900 text-white">
        <div className="max-w-6xl mx-auto px-6 text-center">
          <h2 className="text-4xl md:text-5xl font-bold mb-6">COURSE CONTENT / LESSON PLAN</h2>
          <p className="text-3xl font-bold text-pink-400">Course Title: UI/UX Design with Figma & Adobe XD</p>
          <p className="text-xl mt-6 flex items-center justify-center gap-3">
            <Clock className="w-8 h-8 text-pink-400" />
            Duration: <span className="font-bold text-pink-400">3 Months</span>
          </p>
        </div>
      </section>

      {/* TRAINER */}
      <section className="py-16 bg-black">
        <div className="max-w-4xl mx-auto px-6 text-center">
          <motion.div
            whileHover={{ scale: 1.05 }}
            className="inline-flex flex-col md:flex-row items-center gap-8 bg-linear-to-r from-purple-800 to-pink-700 text-white p-12 rounded-3xl shadow-2xl border-4 border-pink-600"
          >
            <MousePointer className="w-24 h-24 text-pink-300" />
            <div className="text-center md:text-left">
              <h3 className="text-2xl font-bold">Trainer Name</h3>
              <p className="text-4xl font-extrabold mt-2">Ayesha Khan</p>
              <p className="text-lg opacity-90 mt-2">Senior UI/UX Designer | Figma Expert | 10+ Years Experience</p>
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
              className="bg-linear-to-r from-gray-800 to-black rounded-3xl shadow-2xl overflow-hidden border-2 border-pink-900 hover:border-pink-500 transition-all"
            >
              <div className="bg-linear-to-r from-purple-700 to-pink-600 text-white p-8">
                <h3 className="text-3xl font-extrabold">{week.week}</h3>
                <h4 className="text-2xl font-bold mt-2">{week.title}</h4>
              </div>
              <div className="p-8 grid grid-cols-1 md:grid-cols-2 gap-6">
                {week.days.map((day, i) => (
                  <div key={i} className="flex gap-5 bg-gray-800/60 p-6 rounded-2xl border border-pink-900/40 hover:bg-pink-950/30 hover:border-pink-500 transition-all duration-300">
                    <Sparkles className="w-8 h-8 text-pink-400 shrink-0 mt-1" />
                    <div>
                      <span className="text-pink-400 font-bold text-lg">{day.substring(0, 5)}</span>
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
          <h2 className="text-4xl md:text-5xl font-extrabold text-center mb-16 text-pink-400">Reference Links</h2>
          <div className="grid grid-cols-1 md:grid-cols-3 gap-10">
            {referenceLinks.map((link, i) => (
              <motion.a
                key={i}
                href={link}
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ scale: 1.1, y: -10 }}
                className="bg-linear-to-br from-purple-800 to-pink-800 text-white p-12 rounded-3xl shadow-2xl text-center hover:shadow-pink-600/60 transition-all border-2 border-pink-700"
              >
                <PlayCircle className="w-20 h-20 mx-auto mb-4" />
                <p className="font-bold text-xl">Figma Tutorial {i + 1}</p>
                <ExternalLink className="w-8 h-8 mx-auto mt-6" />
              </motion.a>
            ))}
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="bg-gray-950 text-white py-16 text-center text-xl font-bold">
        <p>
          2024 © Copyright <span className="text-pink-400">TECH-HUB</span>
          <br />
          And Design By <a href="https://jakba.com" className="text-pink-400 hover:underline">Jakba.com</a>
        </p>
      </footer>
    </>
  );
}