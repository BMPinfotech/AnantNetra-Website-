"use client";

import React from "react";
import { m } from "framer-motion";
import { CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import SpotlightCard from "@/components/SpotlightCard";
import { EASE_OUT_EXPO, VIEWPORT_BIDIRECTIONAL } from "@/components/motion/MotionPrimitives";
import {
  Lightbulb,
  Target,
  TrendingUp,
  Shield,
  Cloud,
  Network,
  Code,
  BarChart3,
  Users,
  Zap,
  CheckCircle2,
} from "lucide-react";

const itConsultancyServices = [
  {
    title: "Strategic IT Planning",
    description:
      "Develop comprehensive technology roadmaps aligned with your business objectives. We analyze your current infrastructure and design scalable solutions for future growth.",
    icon: Target,
    features: ["Technology Assessment", "Digital Transformation Roadmap", "IT Budget Planning", "Vendor Selection"],
  },
  {
    title: "Cloud Architecture & Migration",
    description:
      "Seamless cloud migration strategies and architecture design. We help you leverage AWS, Azure, and GCP for optimal performance and cost efficiency.",
    icon: Cloud,
    features: ["Cloud Strategy", "Migration Planning", "Multi-Cloud Solutions", "Cost Optimization"],
  },
  {
    title: "Cybersecurity Advisory",
    description:
      "Comprehensive security assessments and zero-trust framework implementation. Protect your digital assets with enterprise-grade security solutions.",
    icon: Shield,
    features: ["Security Audits", "Risk Assessment", "Compliance Consulting", "Incident Response Planning"],
  },
  {
    title: "Data Analytics & Business Intelligence",
    description:
      "Transform raw data into actionable insights. Build robust BI solutions that drive data-driven decision making across your organization.",
    icon: BarChart3,
    features: ["Data Strategy", "BI Implementation", "Predictive Analytics", "Real-time Dashboards"],
  },
  {
    title: "DevOps & Infrastructure",
    description:
      "Accelerate development cycles with modern DevOps practices. Implement CI/CD pipelines, containerization, and infrastructure as code.",
    icon: Code,
    features: ["CI/CD Implementation", "Container Orchestration", "Infrastructure Automation", "Performance Optimization"],
  },
  {
    title: "Enterprise Architecture",
    description:
      "Design scalable, maintainable enterprise systems. We create architecture blueprints that support long-term business growth and innovation.",
    icon: Network,
    features: ["System Design", "Integration Strategy", "API Architecture", "Microservices Planning"],
  },
];

const benefits = [
  {
    icon: TrendingUp,
    title: "Cost Optimization",
    description: "Reduce IT costs by up to 30% through strategic planning and resource optimization",
  },
  {
    icon: Zap,
    title: "Faster Time-to-Market",
    description: "Accelerate product launches with streamlined processes and modern methodologies",
  },
  {
    icon: Users,
    title: "Expert Guidance",
    description: "Access to senior consultants with 10+ years of industry experience",
  },
  {
    icon: CheckCircle2,
    title: "Risk Mitigation",
    description: "Proactive identification and resolution of potential IT challenges before they impact business",
  },
];

function ITConsultancyPage() {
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
                <Lightbulb className="w-6 h-6" />
              </span>
              <h1 className="font-heading text-4xl sm:text-5xl md:text-6xl font-bold text-brand-text">
                IT Consultancy
              </h1>
            </div>
            <p className="brand-prose mt-4 text-base sm:text-lg md:text-xl max-w-3xl mx-auto">
              Bridging technology with business goals through expert advisory and customized roadmaps.
              We transform your IT challenges into strategic advantages.
            </p>
          </m.div>

          {/* Services Grid */}
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 mt-12">
            {itConsultancyServices.map((service, index) => {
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
              Why Choose Our IT Consultancy?
            </h2>
            <p className="brand-prose text-base md:text-lg max-w-2xl mx-auto">
              We deliver measurable results that drive business growth and operational excellence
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
}

export default ITConsultancyPage;
