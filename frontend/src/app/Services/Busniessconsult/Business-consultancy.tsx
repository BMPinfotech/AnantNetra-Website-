"use client";

import React from "react";
import { m } from "framer-motion";
import { CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import SpotlightCard from "@/components/SpotlightCard";
import { EASE_OUT_EXPO, VIEWPORT_BIDIRECTIONAL } from "@/components/motion/MotionPrimitives";
import {
  Briefcase,
  Target,
  TrendingUp,
  DollarSign,
  Users,
  BarChart3,
  Building2,
  Handshake,
  Rocket,
  CheckCircle2,
  Zap,
} from "lucide-react";

const businessConsultancyServices = [
  {
    title: "Strategic Business Planning",
    description:
      "Develop comprehensive business strategies aligned with your vision. We analyze market trends, competitive landscape, and design actionable roadmaps for sustainable growth.",
    icon: Target,
    features: ["Market Analysis", "Business Model Design", "Strategic Roadmap", "Competitive Positioning"],
  },
  {
    title: "Financial Advisory & Planning",
    description:
      "Optimize your financial performance with expert guidance on budgeting, forecasting, and investment strategies. Maximize profitability and ensure sustainable financial health.",
    icon: DollarSign,
    features: ["Financial Analysis", "Budget Planning", "Investment Strategy", "Cash Flow Optimization"],
  },
  {
    title: "Organizational Development",
    description:
      "Transform your organizational structure for maximum efficiency. We help design teams, processes, and culture that drive productivity and employee engagement.",
    icon: Building2,
    features: ["Organizational Design", "Change Management", "Culture Transformation", "Talent Strategy"],
  },
  {
    title: "Market Research & Analysis",
    description:
      "Make data-driven decisions with comprehensive market insights. Understand customer behavior, market trends, and identify growth opportunities.",
    icon: BarChart3,
    features: ["Market Research", "Customer Analysis", "Trend Identification", "Opportunity Assessment"],
  },
  {
    title: "Business Process Optimization",
    description:
      "Streamline operations and eliminate inefficiencies. We analyze your processes and implement best practices to reduce costs and improve quality.",
    icon: Rocket,
    features: ["Process Analysis", "Workflow Optimization", "Quality Improvement", "Cost Reduction"],
  },
  {
    title: "Partnership & Alliances",
    description:
      "Build strategic partnerships that accelerate growth. We help identify, negotiate, and manage alliances that create mutual value and expand market reach.",
    icon: Handshake,
    features: ["Partnership Strategy", "Alliance Development", "Joint Ventures", "Channel Partnerships"],
  },
];

const benefits = [
  {
    icon: TrendingUp,
    title: "Revenue Growth",
    description: "Increase revenue by up to 40% through strategic planning and market expansion strategies",
  },
  {
    icon: Zap,
    title: "Operational Excellence",
    description: "Improve efficiency and reduce operational costs with optimized processes and workflows",
  },
  {
    icon: Users,
    title: "Expert Advisory",
    description: "Access to senior business consultants with 15+ years of industry experience",
  },
  {
    icon: CheckCircle2,
    title: "Risk Management",
    description: "Proactive identification and mitigation of business risks before they impact operations",
  },
];

function BusinessConsultancyPage() {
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
                <Briefcase className="w-6 h-6" />
              </span>
              <h1 className="font-heading text-4xl sm:text-5xl md:text-6xl font-bold text-brand-text">
                Business Consultancy
              </h1>
            </div>
            <p className="brand-prose mt-4 text-base sm:text-lg md:text-xl max-w-3xl mx-auto">
              Empowering businesses to achieve their goals through strategic insights and proven methodologies.
              We transform challenges into opportunities for sustainable growth.
            </p>
          </m.div>

          {/* Services Grid */}
          <div className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3 mt-12">
            {businessConsultancyServices.map((service, index) => {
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
              Why Choose Our Business Consultancy?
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

export default BusinessConsultancyPage;
