"use client";
import React from "react";
import { m } from "framer-motion";
import { CheckCircle2 } from "lucide-react";
import { EASE_OUT_EXPO, MotionReveal, VIEWPORT_BIDIRECTIONAL } from "@/components/motion/MotionPrimitives";

interface AgendaItem {
    id: number;
    activity: string;
    description?: string;
    topics?: string[]
}

interface AgendaSectionProps {
    agenda: AgendaItem[];
}

export default function AgendaSection({ agenda }: AgendaSectionProps) {
    return (
        <section className="py-10 md:py-12 bg-brand-ink text-brand-text overflow-hidden">
            <div className="brand-container">
                <MotionReveal className="text-center mb-10">
                    <h2 className="font-heading text-2xl sm:text-3xl md:text-4xl lg:text-[2.75rem] font-bold text-brand-text mb-4">
                        Event <span className="brand-text-gradient">Agenda</span>
                    </h2>
                    <p className="text-brand-muted max-w-3xl mx-auto">
                        Join an exclusive evening of meaningful conversations, founder networking, collaborative learning, and real-world
                        business discussions. This event is designed to bring together entrepreneurs, startup founders, business owners, and
                        innovators to share experiences, exchange ideas, and build valuable connections in a relaxed and engaging
                        environment
                    </p>
                </MotionReveal>

                <div className="relative space-y-8">
                    {/* Timeline Line */}
                    <div className="absolute left-4 md:left-1/2 top-0 bottom-0 w-px bg-line-dark transform md:-translate-x-1/2 hidden sm:block" />

                    {agenda.map((item, index) => (
                        <m.div
                            key={item.id}
                            initial={{ opacity: 0, x: index % 2 === 0 ? -36 : 36 }}
                            whileInView={{ opacity: 1, x: 0 }}
                            transition={{ duration: 0.5, delay: index * 0.08, ease: EASE_OUT_EXPO }}
                            viewport={VIEWPORT_BIDIRECTIONAL}
                            className={`flex flex-col md:flex-row items-center gap-8 ${index % 2 === 0 ? "md:flex-row-reverse" : ""
                                }`}
                        >
                            {/* Content Card */}
                            <div className="w-full md:w-1/2 group">
                                <div className="p-6 bg-brand-surface/70 rounded-3xl border border-line-dark hover:border-brand-accent/50 transition-colors shadow-sm hover:shadow-lg">
                                    {/* <div className="flex items-center gap-3 mb-3">
                                        <span className="p-2 bg-brand-accent/10 rounded-xl">
                                            <Clock className="w-5 h-5 text-brand-accent" />
                                        </span>
                                        <span className="text-lg font-bold text-brand-accent">
                                            {item.time}
                                        </span>
                                    </div> */}
                                    <h3 className="text-xl font-bold text-brand-text mb-2 group-hover:text-brand-accent transition-colors">
                                        {item.activity}
                                    </h3>
                                    {item.description && (
                                        <p className="text-brand-muted text-sm leading-relaxed">
                                            {item.description}
                                        </p>
                                    )}
                                    {
                                        item.topics && item.topics.length > 0 && (
                                            <div className="flex flex-wrap gap-2 mt-4">
                                                {item.topics.map((topic, i) => (
                                                    <span
                                                        key={i}
                                                        className="inline-flex items-center px-3 py-1 rounded-full text-xs font-medium bg-brand-accent/15 text-brand-accent border border-brand-accent/30"
                                                    >
                                                        {topic}
                                                    </span>
                                                ))}
                                            </div>
                                        )
                                    }
                                </div>
                            </div>

                            {/* Dot in Middle */}
                            <div className="absolute left-4 md:left-1/2 w-8 h-8 bg-brand-accent rounded-full border-4 border-brand-ink transform -translate-x-1/2 hidden sm:flex items-center justify-center z-10 shadow-lg shadow-brand-accent/20">
                                <CheckCircle2 className="w-4 h-4 text-brand-ink" />
                            </div>

                            {/* Empty Space for layout */}
                            <div className="hidden md:block md:w-1/2" />
                        </m.div>
                    ))}
                </div>
            </div>
        </section>
    );
}
