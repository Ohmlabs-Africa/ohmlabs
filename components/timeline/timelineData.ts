import {
    Rocket,
    Search,
    FileText,
    Settings,
    Handshake,
    LifeBuoy,
} from "lucide-react";
import type { LucideIcon } from "lucide-react";

export interface TimelineStep {
    id: number;
    title: string;
    subtitle: string;
    description: string;
    icon: LucideIcon;
}

export const timelineSteps: TimelineStep[] = [
    {
        id: 1,
        title: "First Conversation",
        subtitle: "Goals & Fit",
        description:
            "We start by learning about your business, the challenge you want to solve, your goals and the people involved, then agree whether we're a good fit to work together.",
        icon: Rocket,
    },

    {
        id: 2,
        title: "Discovery & Scope",
        subtitle: "Requirements & Current State",
        description:
            "Together, we map your workflows, existing systems, constraints and requirements to define the problem clearly and identify the right priorities.",
        icon: Search,
    },

    {
        id: 3,
        title: "Solution Proposal",
        subtitle: "Approach, Scope & Investment",
        description:
            "We present a recommended solution, proposed deliverables, milestones, schedule and investment for your review before any work begins.",
        icon: FileText,
    },

    {
        id: 4,
        title: "Project Kickoff",
        subtitle: "Agreement & Shared Plan",
        description:
            "Once the scope is approved, we align on responsibilities, access, communication and milestones so everyone knows how the engagement will run.",
        icon: Handshake,
    },

    {
        id: 5,
        title: "Build & Review",
        subtitle: "Implementation & Feedback",
        description:
            "We design, build and test the agreed solution, sharing progress and review points so your feedback can guide the work as it takes shape.",
        icon: Settings,
    },
    {
        id: 6,
        title: "Launch & Partnership",
        subtitle: "Handover & Ongoing Support",
        description:
            "We prepare the solution for launch, hand over the knowledge your team needs and agree on any ongoing support for the next stage of growth.",
        icon: LifeBuoy,
    },
];