"use client";
import React from "react";
import { m } from "framer-motion";
import { Calendar, Users, Zap, Award } from "lucide-react";
import { EASE_OUT_EXPO } from "@/components/motion/MotionPrimitives";

const highlights = [
    { id: 1, title: "Expert-Led Sessions", description: "Learn from industry leaders & innovators", icon: Calendar },
    { id: 2, title: "Meaningful Connections", description: "Network with professionals and peers worldwide", icon: Users },
    { id: 3, title: "Future-Ready Insights", description: "Explore emerging trends and technologies", icon: Zap },
    { id: 4, title: "Practical Takeaways", description: "Gain actionable strategies you can implement", icon: Award },
];

export default function EventsHero() {
    return (
        <section className="relative py-12 md:py-14 overflow-hidden bg-brand-ink text-brand-text">
            {/* Background Pattern */}
            <div className="absolute inset-0 brand-grid-pattern opacity-40">
                <div className="absolute pointer-events-none inset-0 flex items-center justify-center bg-brand-ink mask-[radial-gradient(ellipse_at_center,transparent_20%,black)]"></div>
            </div>

            <div className="brand-container relative z-10 text-center">
                <m.div
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.6, ease: EASE_OUT_EXPO }}
                    className="mt-2"
                >
                     <span className="inline-block py-1 px-3 rounded-full bg-brand-accent/15 text-brand-accent text-xs font-mono uppercase tracking-[0.16em] font-semibold mb-6 border border-brand-accent/30"> Stay Connected </span>
                    <h1 className="font-heading text-3xl sm:text-4xl md:text-[2.75rem] lg:text-[3.25rem] font-bold tracking-tight text-brand-text mb-6 leading-[1.12]">
                        Our <span className="brand-text-gradient">Events</span> & Experiences
                    </h1>
                    <p className="text-base sm:text-lg text-brand-muted max-w-2xl mx-auto leading-relaxed font-normal text-center">
                        Join us for industry-leading webinars, workshops, and conferences. Explore our upcoming schedule and revisit our past highlights.
                    </p>
                </m.div>

                <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-0 mt-16 lg:divide-x lg:divide-line-dark">
                    {highlights.map((item, idx) => {
                        const IconComponent = item.icon;
                        return (
                            <m.div
                                key={item.id}
                                initial={{ opacity: 0, y: 16 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ duration: 0.45, delay: 0.12 + idx * 0.08, ease: EASE_OUT_EXPO }}
                                whileHover={{ y: -3 }}
                                className="flex items-start gap-4 p-4 lg:px-8 first:lg:pl-0 last:lg:pr-0"
                            >
                                <div className="shrink-0 w-12 h-12 rounded-full bg-brand-surface border border-brand-accent/30 flex items-center justify-center shadow-lg shadow-brand-accent/15">
                                    <IconComponent className="w-5 h-5 text-brand-accent" />
                                </div>
                                <div className="text-left">
                                    <h3 className="text-base font-bold text-brand-text">{item.title}</h3>
                                    <p className="text-sm text-brand-muted mt-1">{item.description}</p>
                                </div>
                            </m.div>
                        );
                    })}
                </div>
            </div>

            {/* Decorative Blur */}
            <div className="absolute -top-24 -left-24 w-96 h-96 bg-brand-accent/10 rounded-full blur-3xl pointer-events-none" />
            <div className="absolute -bottom-24 -right-24 w-96 h-96 bg-brand-lavender/10 rounded-full blur-3xl pointer-events-none" />
        </section>
    );
}
