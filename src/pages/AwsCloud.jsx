// src/pages/AwsCloud.jsx
import React from 'react';
import { motion } from 'framer-motion';
import { Cloud, Clock, ExternalLink, PlayCircle, Server, Globe } from 'lucide-react';

const syllabusData = [
  { week: "Week 1", title: "Introduction to Cloud Computing and AWS", days: [
    "Day 1: Introduction to Cloud Computing • Definition and benefits • Cloud deployment models (Public, Private, Hybrid) • Cloud service models (IaaS, PaaS, SaaS)",
    "Day 2: Overview of AWS • Introduction to AWS and its global infrastructure (Regions, Availability Zones) • Overview of key AWS services",
    "Day 3: AWS Management Tools • AWS Management Console • AWS CLI and AWS SDKs",
    "Day 4: Setting Up Your AWS Account • Creating an AWS account • Exploring the AWS Management Console • Understanding IAM",
    "Day 5: Hands-On Lab • Navigate AWS Management Console • Set up IAM users, groups, and roles"
  ]},
  { week: "Week 2", title: "Compute Services", days: [
    "Day 1: Amazon EC2 Overview • Introduction to EC2 • Instance types and pricing (On-Demand, Reserved, Spot)",
    "Day 2: EC2 Configuration • Launching and configuring EC2 instances • Security groups and key pairs",
    "Day 3: Amazon EC2 Advanced Features • Auto Scaling and Elastic Load Balancing • EC2 lifecycle management",
    "Day 4: Introduction to AWS Lambda • Overview of serverless computing • Creating and deploying Lambda functions",
    "Day 5: Hands-On Lab • Launch, configure EC2 instances • Create a basic Lambda function"
  ]},
  { week: "Week 3", title: "Storage Services", days: [
    "Day 1: Amazon S3 Overview • Buckets, objects, and storage classes",
    "Day 2: S3 Configuration and Management • Uploading, bucket policies, access controls",
    "Day 3: EBS Overview • Elastic Block Store • Volume types and use cases",
    "Day 4: Glacier and Data Archiving • Lifecycle policies for archival storage",
    "Day 5: Hands-On Lab • Create S3 buckets • Attach EBS volumes to EC2"
  ]},
  { week: "Week 4", title: "Database Services", days: [
    "Day 1: Introduction to Amazon RDS • Supported engines and features",
    "Day 2: Setting Up RDS Instances • Multi-AZ, automated backups",
    "Day 3: Introduction to Amazon DynamoDB • NoSQL key-value and document database",
    "Day 4: Amazon Aurora • Features and benefits vs other RDS engines",
    "Day 5: Hands-On Lab • Set up RDS and DynamoDB • Create and query tables"
  ]},
  { week: "Week 5", title: "Networking Services", days: [
    "Day 1: Introduction to Amazon VPC • Subnets, route tables, internet gateways",
    "Day 2: VPC Security and Management • Security groups, NACLs, VPC peering",
    "Day 3: Amazon Route 53 • DNS management, routing policies, health checks",
    "Day 4: AWS CloudFront • CDN setup and configuration",
    "Day 5: Hands-On Lab • Configure VPC with public/private subnets • Set up Route 53 + CloudFront"
  ]},
  { week: "Week 6", title: "Security and Identity Services", days: [
    "Day 1: AWS IAM Overview • Users, groups, roles, policies",
    "Day 2: AWS KMS and Encryption • Key Management Service",
    "Day 3: AWS Shield and WAF • DDoS protection and Web Application Firewall",
    "Day 4: Security Best Practices • Regular audits and assessments",
    "Day 5: Hands-On Lab • Configure IAM policies • Encrypt S3 objects with KMS"
  ]},
  { week: "Week 7", title: "Advanced AWS Services", days: [
    "Day 1: Introduction to AWS CloudFormation • Infrastructure as Code (IaC)",
    "Day 2: AWS CodePipeline and CodeBuild • CI/CD pipelines",
    "Day 3: Amazon SageMaker • Machine learning model training",
    "Day 4: Amazon EMR • Big data processing with Hadoop/Spark",
    "Day 5: Hands-On Lab • Deploy app with CloudFormation • Set up CI/CD pipeline"
  ]},
  { week: "Week 8", title: "Serverless Architectures", days: [
    "Day 1: AWS API Gateway • Create and manage REST APIs",
    "Day 2: AWS Step Functions • Workflow automation",
    "Day 3: Serverless Data Processing • Event-driven with Lambda",
    "Day 4: Advanced Serverless Use Cases • Monitoring & troubleshooting",
    "Day 5: Hands-On Lab • Build API with API Gateway + Lambda • Create Step Functions workflow"
  ]},
  { week: "Week 9", title: "Cost Management and Optimization", days: [
    "Day 1: Understanding AWS Pricing • Pricing models and calculators",
    "Day 2: AWS Cost Explorer • Analyze spending and reports",
    "Day 3: Cost Optimization Strategies • Reserved Instances, Spot, Savings Plans",
    "Day 4: Implementing Cost Controls • AWS Budgets and alerts",
    "Day 5: Hands-On Lab • Use Cost Explorer • Set up Budgets and alerts"
  ]},
  { week: "Week 10", title: "Review and Assessment", days: [
    "Day 1: Review of Core Concepts • Comprehensive review of all services",
    "Day 2: Practical Assessments • Quizzes and lab reports",
    "Day 3: Final Project Kickoff • Project scope and planning",
    "Day 4: Project Development • Apply AWS services in real project",
    "Day 5: Project Development • Continue and finalize project"
  ]},
  { week: "Week 11", title: "Final Project Development and Review", days: [
    "Day 1: Final Project Work • Testing and refinement",
    "Day 2: Project Review • Peer and instructor feedback",
    "Day 3: Final Project Presentations • Live demo and Q&A",
    "Day 4: Course Review • Key takeaways and future learning",
    "Day 5: Final Exam • Comprehensive exam on all topics"
  ]},
  { week: "Week 12", title: "Course Wrap-Up and Certification", days: [
    "Day 1: Certification and Wrap-Up • Certificate distribution",
    "Day 2: Career Guidance • Jobs, salaries, certifications (AWS Certified Cloud Practitioner, Solutions Architect)",
    "Day 3-5: Open Lab and Q&A • Extra practice and doubt clearing"
  ]}
];

const referenceLinks = [
  "https://youtu.be/70oYrSnRgoI?si=2E6u9Wttzm7Disgr",
  "https://youtu.be/rKNSc8RrwxA?si=b1GPLzYidbMZ3v0-",
  "https://www.youtube.com/live/Clz6kvOtp_Q?si=pRZQPZQ6m32xUUNb"
];

export default function AwsCloud() {
  return (
    <>
      {/* HERO - AWS BLUE THEME */}
      <motion.section
        initial={{ opacity: 0, y: 50 }}
        whileInView={{ opacity: 1, y: 0 }}
        className="bg-linear-to-br from-blue-950 via-black to-cyan-900 text-white py-24 text-center"
      >
        <h1 class="text-5xl md:text-5xl font-extrabold leading-tight">
          CLOUD COMPUTING <br />
          <span class="text-cyan-400">& AWS</span>
        </h1>
        <p class="mt-6 text-xl md:text-2xl font-light opacity-90">
          Master AWS Cloud in 3 Months • Get Job-Ready for Cloud Engineer Roles
        </p>
        <Cloud class="w-28 h-28 mx-auto mt-8 text-cyan-400 animate-pulse" />
      </motion.section>

      {/* COURSE INFO */}
      <section class="py-16 bg-linear-to-b from-black to-gray-900 text-white">
        <div class="max-w-6xl mx-auto px-6 text-center">
          <h2 class="text-4xl md:text-5xl font-bold mb-6">COURSE CONTENT / LESSON PLAN</h2>
          <p class="text-3xl font-bold text-cyan-400">Course Title: Cloud Computing & AWS</p>
          <p class="text-xl mt-6 flex items-center justify-center gap-3">
            <Clock class="w-8 h-8 text-cyan-400" />
            Duration: <span class="font-bold text-cyan-400">3 Months</span>
          </p>
        </div>
      </section>

      {/* TRAINER */}
      <section class="py-16 bg-black">
        <div class="max-w-4xl mx-auto px-6 text-center">
          <motion.div
            whileHover={{ scale: 1.05 }}
            class="inline-flex flex-col md:flex-row items-center gap-8 bg-linear-to-r from-blue-900 to-cyan-800 text-white p-12 rounded-3xl shadow-2xl border-4 border-cyan-600"
          >
            <Server class="w-24 h-24 text-cyan-300" />
            <div class="text-center md:text-left">
              <h3 class="text-2xl font-bold">Trainer Name</h3>
              <p class="text-4xl font-extrabold mt-2">Engr. Ahmed Khan</p>
              <p class="text-lg opacity-90 mt-2">AWS Certified Solutions Architect | 12+ Years Cloud Experience</p>
            </div>
          </motion.div>
        </div>
      </section>

      {/* SYLLABUS */}
      <section class="py-20 bg-gray-900">
        <div class="max-w-7xl mx-auto px-6 space-y-14">
          {syllabusData.map((week, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, x: -100 }}
              whileInView={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.8 }}
              class="bg-linear-to-r from-gray-800 to-black rounded-3xl shadow-2xl overflow-hidden border-2 border-cyan-900 hover:border-cyan-500 transition-all"
            >
              <div class="bg-linear-to-r from-blue-800 to-cyan-700 text-white p-8">
                <h3 class="text-3xl font-extrabold">{week.week}</h3>
                <h4 class="text-2xl font-bold mt-2">{week.title}</h4>
              </div>
              <div class="p-8 grid grid-cols-1 md:grid-cols-2 gap-6">
                {week.days.map((day, i) => (
                  <div key={i} class="flex gap-5 bg-gray-800/70 p-6 rounded-2xl border border-cyan-900/50 hover:bg-cyan-950/40 hover:border-cyan-500 transition-all duration-300">
                    <Globe class="w-8 h-8 text-cyan-400 shrink-0 mt-1" />
                    <div>
                      <span class="text-cyan-400 font-bold text-lg">{day.substring(0, day.indexOf(':'))}</span>
                      <p class="text-gray-200 leading-relaxed mt-1">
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
      <section class="py-20 bg-black">
        <div class="max-w-5xl mx-auto px-6">
          <h2 class="text-4xl md:text-5xl font-extrabold text-center mb-16 text-cyan-400">Reference Links</h2>
          <div class="grid grid-cols-1 md:grid-cols-3 gap-10">
            {referenceLinks.map((link, i) => (
              <motion.a
                key={i}
                href={link}
                target="_blank"
                rel="noopener noreferrer"
                whileHover={{ scale: 1.1, y: -10 }}
                class="bg-linear-to-br from-blue-900 to-cyan-800 text-white p-12 rounded-3xl shadow-2xl text-center hover:shadow-cyan-600/70 transition-all border-2 border-cyan-700"
              >
                <PlayCircle class="w-20 h-20 mx-auto mb-4" />
                <p class="font-bold text-xl">AWS Tutorial {i + 1}</p>
                <ExternalLink class="w-8 h-8 mx-auto mt-6" />
              </motion.a>
            ))}
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer class="bg-gray-950 text-white py-16 text-center text-xl font-bold">
        <p>
          2024 © Copyright <span class="text-cyan-400">TECH-HUB</span>
          <br />
          And Design By <a href="https://jakba.com" class="text-cyan-400 hover:underline">Jakba.com</a>
        </p>
      </footer>
    </>
  );
}