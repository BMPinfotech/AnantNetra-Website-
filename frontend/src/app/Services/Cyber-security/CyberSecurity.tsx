"use client";

import React from "react";
import { m } from "framer-motion";
import { CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import SpotlightCard from "@/components/SpotlightCard";
import { EASE_OUT_EXPO, VIEWPORT_BIDIRECTIONAL } from "@/components/motion/MotionPrimitives";
import {
  Shield,
  Lock,
  Eye,
  Server,
  FileWarning,
  Wifi,
  Users,
  CheckCircle2,
  AlertTriangle,
  Siren,
} from "lucide-react";

const cyberSecurityServices = [
  {
    title: "Vulnerability Assessment",
    description:
      "Identify and quantify security vulnerabilities in your environment with our in-depth assessment services. We provide actionable remediation strategies.",
    icon: Eye,
    features: ["Automated Scanning", "Manual Verification", "Risk Prioritization", "Remediation Guidance"],
  },
  {
    title: "Penetration Testing",
    description:
      "Simulate real-world attacks to identify weaknesses in your systems. Our ethical hackers test your defenses to ensure they can withstand meaningful threats.",
    icon: Shield,
    features: ["Network Penetration", "Web App Testing", "Social Engineering", "Wireless Security"],
  },
  {
    title: "Security Audits & Compliance",
    description:
      "Ensure your organization meets industry standards and regulatory requirements. We guide you through ISO 27001, GDPR, HIPAA, and other compliance frameworks.",
    icon: FileWarning,
    features: ["Gap Analysis", "Policy Development", "Audit Preparation", "Regulatory Mapping"],
  },
  {
    title: "Incident Response",
    description:
      "Rapidly respond to and recover from cyber security incidents. Our team minimizes damage and restoration time to get your business back on track.",
    icon: Siren,
    features: ["24/7 Response Team", "Forensic Analysis", "Containment Strategy", "Post-Incident Review"],
  },
  {
    title: "Cloud Security",
    description:
      "Secure your cloud infrastructure across AWS, Azure, and GCP. We implement best practices to protect your data and applications in the cloud.",
    icon: Server,
    features: ["Cloud Configuration Review", "Identity Management", "Data Encryption", "Secure DevOps"],
  },
  {
    title: "Network Security",
    description:
      "Protect your network infrastructure from unauthorized access and attacks. We design and implement robust firewall, IDS/IPS, and VPN solutions.",
    icon: Wifi,
    features: ["Firewall Management", "Intrusion Detection", "Secure Remote Access", "Network Segmentation"],
  },
];

const benefits = [
  {
    icon: Lock,
    title: "Data Protection",
    description: "Safeguard sensitive customer and business data from breaches and unauthorized access.",
  },
  {
    icon: AlertTriangle,
    title: "Risk Reduction",
    description: "Proactively identify and mitigate security risks before they can be exploited.",
  },
  {
    icon: Users,
    title: "Trust & Reputation",
    description: "Build customer trust by demonstrating a commitment to security and privacy.",
  },
  {
    icon: CheckCircle2,
    title: "Compliance Assurance",
    description: "Avoid penalties and legal issues by maintaining compliance with relevant regulations.",
  },
];

const CyberSecurityPage = () => {
  return (
    <div className="min-h-screen bg-brand-ink text-brand-text">
      {/* Hero Section */}
      <section className="relative w-full py-20 overflow-hidden">
        <div className="brand-grid-pattern pointer-events-none absolute inset-0 opacity-30" />
        <div className="brand-container relative z-10">
          <m.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.55, ease: EASE_OUT_EXPO }}
            className="text-center mb-14"
          >
            <div className="inline-flex items-center justify-center mb-5 mt-6 gap-3">
              <span className="inline-flex h-12 w-12 items-center justify-center rounded-2xl border border-line-dark bg-brand-surface/70 text-brand-accent">
                <Shield className="w-6 h-6" />
              </span>
              <h1 className="font-heading text-4xl sm:text-5xl md:text-6xl font-bold text-brand-text">
                Cyber Security
              </h1>
            </div>
            <p className="brand-prose mt-4 text-base sm:text-lg md:text-xl max-w-3xl mx-auto">
              Protecting your digital assets with advanced security solutions.
              We defend your business against evolving cyber threats.
            </p>
          </m.div>

          {/* Services Grid */}
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 mt-12">
            {cyberSecurityServices.map((service, index) => {
              const Icon = service.icon;
              return (
                <m.div
                  key={service.title}
                  initial={{ opacity: 0, y: 24 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{
                    duration: 0.5,
                    delay: index * 0.06,
                    ease: EASE_OUT_EXPO,
                  }}
                  viewport={VIEWPORT_BIDIRECTIONAL}
                  whileHover={{ y: -4 }}
                >
                  <SpotlightCard
                    spotlightColor="rgba(244, 123, 53, 0.22)"
                    className="group relative h-full flex flex-col bg-brand-surface/70 rounded-2xl border border-line-dark transition-colors duration-200 hover:border-brand-accent/40 p-6"
                  >
                    <CardHeader className="flex flex-col z-20 items-start space-y-4 p-0">
                      <div className="p-3 rounded-xl border border-line-dark bg-brand-ink/70">
                        <Icon className="h-6 w-6 text-brand-accent" />
                      </div>
                      <CardTitle className="font-heading text-xl z-20 font-semibold text-brand-text">
                        {service.title}
                      </CardTitle>
                    </CardHeader>

                    <CardContent className="flex-grow z-20 p-0 mt-4">
                      <p className="text-brand-muted text-sm leading-relaxed mb-4">
                        {service.description}
                      </p>
                      <ul className="space-y-2">
                        {service.features.map((feature, idx) => (
                          <li key={idx} className="flex items-start text-xs text-brand-muted">
                            <CheckCircle2 className="w-4 h-4 text-brand-lavender mr-2 mt-0.5 shrink-0" />
                            <span>{feature}</span>
                          </li>
                        ))}
                      </ul>
                    </CardContent>
                  </SpotlightCard>
                </m.div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Benefits Section */}
      <section className="py-20 border-t border-line-dark bg-brand-surface/35 content-visibility-auto">
        <div className="brand-container">
          <m.div
            initial={{ opacity: 0, y: 20 }}
            whileInView={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.5, ease: EASE_OUT_EXPO }}
            viewport={VIEWPORT_BIDIRECTIONAL}
            className="text-center mb-14"
          >
            <h2 className="font-heading text-3xl md:text-5xl font-bold text-brand-text mb-4">
              Why Choose Our Cyber Security?
            </h2>
            <p className="brand-prose text-base md:text-lg max-w-2xl mx-auto">
              We provide comprehensive protection tailored to your unique business needs.
            </p>
          </m.div>

          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {benefits.map((benefit, index) => {
              const Icon = benefit.icon;
              return (
                <m.div
                  key={benefit.title}
                  initial={{ opacity: 0, y: 20 }}
                  whileInView={{ opacity: 1, y: 0 }}
                  transition={{ duration: 0.45, delay: index * 0.06, ease: EASE_OUT_EXPO }}
                  viewport={VIEWPORT_BIDIRECTIONAL}
                  whileHover={{ y: -4 }}
                  className="bg-brand-surface/70 rounded-2xl p-6 border border-line-dark hover:border-brand-accent/40 transition-colors"
                >
                  <div className="p-3 rounded-xl border border-line-dark bg-brand-ink/70 w-fit mb-4">
                    <Icon className="w-6 h-6 text-brand-accent" />
                  </div>
                  <h3 className="font-heading text-lg font-semibold text-brand-text mb-2">
                    {benefit.title}
                  </h3>
                  <p className="text-sm text-brand-muted leading-relaxed">
                    {benefit.description}
                  </p>
                </m.div>
              );
            })}
          </div>
        </div>
      </section>
    </div>
  );
};

export default React.memo(CyberSecurityPage);
