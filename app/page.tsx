"use client";

// We mark this as a client component because it manages interactive state
// (dialog opening and input tracking) and integrates Framer Motion animations.
import React, { useState } from "react";
import { FadeIn } from "@/components/motion/fade-in";
import { PageTransition } from "@/components/motion/page-transition";
import {
  Card,
  CardHeader,
  CardTitle,
  CardDescription,
  CardContent,
  CardFooter,
} from "@/components/ui/card";
import { Button, buttonVariants } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
} from "@/components/ui/dialog";
import { Sparkles, Terminal, CheckCircle2, ArrowRight } from "lucide-react";
import { motion } from "framer-motion";

export default function Home() {
  const [inputValue, setInputValue] = useState("");
  const [isDialogOpen, setIsDialogOpen] = useState(false);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (inputValue.trim()) {
      setIsDialogOpen(true);
    }
  };

  return (
    <PageTransition className="flex-1 flex flex-col items-center justify-center py-12 md:py-20">
      <div className="container max-w-5xl px-4 sm:px-6 lg:px-8 space-y-16">
        
        {/* Hero Section */}
        <section className="text-center space-y-6">
          <FadeIn direction="up" delay={0.1}>
            <div className="inline-flex items-center gap-1.5 rounded-full border border-primary/20 bg-primary/5 px-3 py-1 text-xs font-semibold text-primary">
              <Sparkles className="h-3.5 w-3.5 animate-pulse" />
              <span>Next.js 16 + Tailwind CSS v4 Starter</span>
            </div>
          </FadeIn>

          <FadeIn direction="up" delay={0.2} className="space-y-4">
            <h1 className="text-4xl font-extrabold tracking-tight sm:text-5xl md:text-6xl bg-clip-text text-transparent bg-gradient-to-r from-foreground to-foreground/75">
              Production-Ready Foundation
            </h1>
            <p className="mx-auto max-w-[700px] text-muted-foreground text-base sm:text-lg">
              A clean, modern boilerplate pre-wired with Next.js App Router, 
              Tailwind CSS, Shadcn UI components, and Framer Motion transitions.
            </p>
          </FadeIn>

          <FadeIn direction="up" delay={0.3} className="flex flex-wrap justify-center gap-4">
            <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
              <a
                href="#integration"
                className={buttonVariants({
                  size: "lg",
                  className: "h-10 px-5 gap-2 font-medium flex items-center justify-center",
                })}
              >
                Test Integration <ArrowRight className="h-4 w-4" />
              </a>
            </motion.div>
            <motion.div whileHover={{ scale: 1.02 }} whileTap={{ scale: 0.98 }}>
              <a
                href="https://github.com"
                target="_blank"
                rel="noopener noreferrer"
                className={buttonVariants({
                  variant: "outline",
                  size: "lg",
                  className: "h-10 px-5 font-medium flex items-center justify-center",
                })}
              >
                View Source
              </a>
            </motion.div>
          </FadeIn>
        </section>

        {/* Feature Grid */}
        <section id="features" className="grid gap-6 sm:grid-cols-2 lg:grid-cols-3">
          <FadeIn direction="up" delay={0.4} className="flex">
            <Card className="flex-1 transition-all duration-200 hover:ring-foreground/20">
              <CardHeader>
                <div className="mb-2 flex h-9 w-9 items-center justify-center rounded-lg bg-primary/10 text-primary">
                  <Terminal className="h-4.5 w-4.5" />
                </div>
                <CardTitle>App Router</CardTitle>
                <CardDescription>
                  TypeScript-first directory structure leveraging React Server Components by default.
                </CardDescription>
              </CardHeader>
            </Card>
          </FadeIn>

          <FadeIn direction="up" delay={0.5} className="flex">
            <Card className="flex-1 transition-all duration-200 hover:ring-foreground/20">
              <CardHeader>
                <div className="mb-2 flex h-9 w-9 items-center justify-center rounded-lg bg-primary/10 text-primary">
                  <Sparkles className="h-4.5 w-4.5" />
                </div>
                <CardTitle>Tailwind & Shadcn</CardTitle>
                <CardDescription>
                  Tailwind CSS v4 utilities unified with flexible Radix/Base-UI headless primitives.
                </CardDescription>
              </CardHeader>
            </Card>
          </FadeIn>

          <FadeIn direction="up" delay={0.6} className="flex sm:col-span-2 lg:col-span-1">
            <Card className="flex-1 transition-all duration-200 hover:ring-foreground/20">
              <CardHeader>
                <div className="mb-2 flex h-9 w-9 items-center justify-center rounded-lg bg-primary/10 text-primary">
                  <CheckCircle2 className="h-4.5 w-4.5" />
                </div>
                <CardTitle>Framer Motion</CardTitle>
                <CardDescription>
                  Premium scroll trigger animations and micro-interactions running smoothly out of the box.
                </CardDescription>
              </CardHeader>
            </Card>
          </FadeIn>
        </section>

        {/* Integration Demo Section */}
        <section id="integration" className="max-w-md mx-auto pt-4">
          <FadeIn direction="up" delay={0.7}>
            <Card className="shadow-lg border-primary/10">
              <CardHeader>
                <CardTitle>Interactive Stack Test</CardTitle>
                <CardDescription>
                  Enter your name to trigger the complete Shadcn + Framer Motion interactive feedback loop.
                </CardDescription>
              </CardHeader>
              
              <form onSubmit={handleSubmit}>
                <CardContent className="space-y-4">
                  <div className="space-y-2">
                    <label htmlFor="name-input" className="text-xs font-semibold uppercase tracking-wider text-muted-foreground">
                      Your Name
                    </label>
                    <Input
                      id="name-input"
                      type="text"
                      placeholder="e.g. John Doe"
                      value={inputValue}
                      onChange={(e) => setInputValue(e.target.value)}
                      required
                      className="transition-all duration-200 focus-visible:ring-primary/20"
                    />
                  </div>
                </CardContent>

                <CardFooter className="flex justify-end bg-muted/20">
                  <motion.div
                    whileHover={{ scale: 1.02 }}
                    whileTap={{ scale: 0.98 }}
                  >
                    <Button type="submit" className="font-semibold px-4">
                      Submit Feedback
                    </Button>
                  </motion.div>
                </CardFooter>
              </form>
            </Card>
          </FadeIn>
        </section>

        {/* Success Modal (Shadcn Dialog Component) */}
        <Dialog open={isDialogOpen} onOpenChange={setIsDialogOpen}>
          <DialogContent className="max-w-md">
            <DialogHeader>
              <div className="mx-auto mb-3 flex h-12 w-12 items-center justify-center rounded-full bg-green-100 text-green-600 dark:bg-green-950/50 dark:text-green-400">
                <CheckCircle2 className="h-6 w-6" />
              </div>
              <DialogTitle className="text-center text-lg">Stack Validation Complete!</DialogTitle>
              <DialogDescription className="text-center">
                Congratulations, <span className="font-semibold text-foreground">{inputValue}</span>! 
                Next.js, Tailwind v4, Shadcn components (Card, Input, Button, Dialog), and Framer Motion are all verified and running smoothly.
              </DialogDescription>
            </DialogHeader>
            <DialogFooter className="sm:justify-center">
              <Button onClick={() => setIsDialogOpen(false)} className="w-full sm:w-auto font-medium">
                Awesome
              </Button>
            </DialogFooter>
          </DialogContent>
        </Dialog>

      </div>
    </PageTransition>
  );
}
