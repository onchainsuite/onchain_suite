"use client";

import { useState } from "react";
import {
  Check,
  Sparkles,
  Mail,
  Calendar,
  Users,
  FileText,
  CreditCard,
  Settings,
  Database,
  Zap,
  Bell,
  Target,
  Workflow,
} from "lucide-react";
import { Carousel, CarouselItem, CarouselContent } from "@/ui/carousel";
import { Card, CardContent } from "@/ui/card";

const tasks = [
  {
    title: "Connect email",
    description: "Sync your emails for fast follow-ups and a single inbox.",
    completed: true,
    icon: Mail,
  },
  {
    title: "Connect calendar",
    description: "Connect your calendar to track meetings and stay organized.",
    completed: true,
    icon: Calendar,
  },
  {
    title: "Personalize workspace",
    description:
      "Tell us how your team sells and your brand's tone. Get smarter suggestions and a setup that fits your style.",
    completed: false,
    icon: Sparkles,
  },
  {
    title: "Invite team members",
    description: "Add your team to collaborate on deals and share insights.",
    completed: false,
    icon: Users,
  },
  {
    title: "Import contacts",
    description: "Bring in your existing contacts to get started faster.",
    completed: false,
    icon: FileText,
  },
  {
    title: "Set up billing",
    description: "Configure payment methods and billing preferences.",
    completed: false,
    icon: CreditCard,
  },
  {
    title: "Configure integrations",
    description: "Connect your favorite tools and automate workflows.",
    completed: false,
    icon: Settings,
  },
  {
    title: "Set up database",
    description: "Organize your data with custom fields and pipelines.",
    completed: false,
    icon: Database,
  },
  {
    title: "Enable automations",
    description: "Automate repetitive tasks and save time.",
    completed: false,
    icon: Zap,
  },
  {
    title: "Configure notifications",
    description: "Stay updated with customized alert preferences.",
    completed: false,
    icon: Bell,
  },
  {
    title: "Set sales goals",
    description: "Define targets and track your team's performance.",
    completed: false,
    icon: Target,
  },
  {
    title: "Create workflows",
    description: "Build custom processes to streamline your sales pipeline.",
    completed: false,
    icon: Workflow,
  },
];

export function GetStartedSection() {
  const completedCount = tasks.filter((t) => t.completed).length;

  return (
    <Carousel
      className="w-full max-w-4xl mx-auto"
      title={
        <div className="flex items-center gap-2 md:gap-3">
          <h2 className="text-lg font-semibold text-foreground md:text-xl">
            Get started
          </h2>
          <span className="rounded-full bg-accent px-2 py-0.5 text-xs font-medium text-accent-foreground md:px-2.5">
            {completedCount} of {tasks.length} done
          </span>
        </div>
      }
    >
      <CarouselContent className="-ml-2 md:-ml-4">
        {tasks.map((task, index) => {
          const Icon = task.icon;
          return (
            <CarouselItem
              key={index}
              className="pl-2 md:pl-4 basis-full sm:basis-1/2 lg:basis-1/3"
            >
              <Card
                className={`h-full transition-colors ${task.completed ? "bg-muted/50" : ""}`}
              >
                <CardContent className="flex flex-col gap-3 p-4">
                  <div className="flex items-start justify-between">
                    <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-primary/10">
                      <Icon className="h-5 w-5 text-primary" />
                    </div>
                    {task.completed && (
                      <div className="flex h-6 w-6 items-center justify-center rounded-full bg-green-500">
                        <Check className="h-4 w-4 text-white" />
                      </div>
                    )}
                  </div>
                  <div className="flex flex-col gap-1">
                    <h3
                      className={`font-semibold ${task.completed ? "text-muted-foreground" : "text-foreground"}`}
                    >
                      {task.title}
                    </h3>
                    <p className="text-sm text-muted-foreground line-clamp-2">
                      {task.description}
                    </p>
                  </div>
                </CardContent>
              </Card>
            </CarouselItem>
          );
        })}
      </CarouselContent>
    </Carousel>
  );
}
