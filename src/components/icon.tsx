"use client";

import { useState } from "react";
import { useTheme } from "@/components/theme-provider";
import {
  ArrowUpRight,
  BracketsCurly,
  Database,
  GithubLogo,
  GitBranch,
  Lightning,
  MapPin,
  RocketLaunch,
  ShieldCheck,
  Stack,
  TerminalWindow,
  VideoCamera,
  Sun,
  Moon,
  LinkedinLogo,
  EnvelopeSimple,
  FileText,
  Globe,
  Atom,
  Coffee,
  Leaf,
  Cpu,
  CreditCard,
  Cloud,
  Key,
  Radio,
  X,
} from "@phosphor-icons/react";
import type { IconProps } from "@phosphor-icons/react";

const icons = {
  // Navigation & General
  arrow: ArrowUpRight,
  backend: TerminalWindow,
  database: Database,
  github: GithubLogo,
  branch: GitBranch,
  lightning: Lightning,
  location: MapPin,
  rocket: RocketLaunch,
  shield: ShieldCheck,
  stack: Stack,
  code: BracketsCurly,
  video: VideoCamera,
  sun: Sun,
  moon: Moon,
  linkedin: LinkedinLogo,
  email: EnvelopeSimple,
  resume: FileText,
  globe: Globe,
  close: X,

  // Tech specific representations
  react: Atom,
  nextjs: Atom,
  java: Coffee,
  springboot: Leaf,
  springcloud: Leaf,
  nestjs: Cpu,
  nodejs: TerminalWindow,
  docker: TerminalWindow,
  dockercompose: TerminalWindow,
  database_generic: Database,
  stripe: CreditCard,
  aws: Cloud,
  clerk: Key,
  websocket: Radio,
  socketio: Radio,
  kafka: GitBranch,
};

export type IconName = keyof typeof icons;

type PortfolioIconProps = IconProps & {
  name: IconName;
};

export function PortfolioIcon({
  name,
  weight = "regular",
  ...props
}: PortfolioIconProps) {
  const Icon = icons[name] || BracketsCurly; // fallback to code brackets if icon not found
  return <Icon aria-hidden="true" weight={weight} {...props} />;
}

// Helper to map tech stack string to an icon key
export function getTechIconName(tech: string): IconName {
  const t = tech.toLowerCase().replace(/[\s\.\-\/]/g, "");

  if (t.includes("react") || t.includes("next")) return "react";
  if (t === "java") return "java";
  if (t.includes("springboot")) return "springboot";
  if (t.includes("springcloud")) return "springcloud";
  if (t.includes("nestjs")) return "nestjs";
  if (t.includes("node") || t.includes("express")) return "nodejs";
  if (t.includes("docker")) return "docker";
  if (
    t.includes("redis") ||
    t.includes("sql") ||
    t.includes("mongo") ||
    t.includes("postgres") ||
    t.includes("db") ||
    t.includes("prisma")
  )
    return "database";
  if (t.includes("stripe")) return "stripe";
  if (t.includes("aws") || t.includes("cloud") || t.includes("vercel"))
    return "aws";
  if (t.includes("clerk") || t.includes("kong")) return "clerk";
  if (t.includes("websocket") || t.includes("socket") || t.includes("livekit"))
    return "websocket";
  if (t.includes("kafka")) return "kafka";
  if (t.includes("qdrant")) return "database";

  return "code";
}

const THEMED_SVG_SLUGS = new Set([
  "mysql",
  "prisma",
  "github",
  "shadcn-ui",
  "socketdotio",
  "clerk",
  "mongodb",
]);

const DARK_INVERT_SLUGS = new Set(["express", "kafka", "expo", "nextjs"]);

// Helper to map tech stack string to thesvg.org URL (theme-aware)
export function getTheSvgUrl(
  tech: string,
  theme: "light" | "dark" = "light",
): string | null {
  const t = tech.toLowerCase().replace(/[\s\.\-\/\(\)]/g, "");

  const map: Record<string, string> = {
    java: "java",
    javascript: "javascript",
    typescript: "typescript",
    python: "python",
    springboot: "spring-boot",
    springcloud: "spring",
    springsecurity: "spring",
    springdatajpa: "spring",
    springai: "spring",
    redis: "redis",
    kafka: "kafka",
    nodejs: "nodedotjs",
    express: "express",
    expressjs: "express",
    nestjs: "nestjs",
    nextjs: "nextjs",
    react: "react",
    reactjs: "react",
    reactnative: "react",
    reactquery: "react-query",
    reduxtoolkit: "redux",
    vite: "vite",
    expo: "expo",
    exporouter: "expo",
    tailwindcss: "tailwind-css",
    shadcnui: "shadcn-ui",
    html5: "html5",
    css3: "css3",
    mysql: "mysql",
    mariadb: "mariadb",
    postgresql: "postgresql",
    pgvector: "postgresql",
    mongodb: "mongodb",
    prisma: "prisma",
    docker: "docker",
    git: "git",
    github: "github",
    githubactions: "github-actions",
    awsec2: "aws",
    awss3: "aws",
    awssdk: "aws",
    nginx: "nginx",
    linux: "linux",
    jwt: "jwt",
    oauth2: "oauth",
    cloudinary: "cloudinary",
    socketio: "socketdotio",
    stripeapi: "stripe",
    clerkauth: "clerk",
    appwritecloud: "appwrite",
  };

  const slug = map[t];
  if (!slug) return null;

  const variant = THEMED_SVG_SLUGS.has(slug) ? theme : "default";
  return `https://thesvg.org/icons/${slug}/${variant}.svg`;
}

export function shouldInvertTechIconInDark(tech: string): boolean {
  const t = tech.toLowerCase().replace(/[\s\.\-\/\(\)]/g, "");
  if (t === "express" || t === "expressjs") return DARK_INVERT_SLUGS.has("express");
  if (t === "kafka") return DARK_INVERT_SLUGS.has("kafka");
  if (t === "expo" || t === "exporouter") return DARK_INVERT_SLUGS.has("expo");
  if (t === "nextjs") return DARK_INVERT_SLUGS.has("nextjs");
  return false;
}

export function TechLogo({
  item,
  size = 14,
}: {
  item: string;
  size?: number;
}) {
  const { theme } = useTheme();
  const [failedUrl, setFailedUrl] = useState<string | null>(null);
  const svgUrl = getTheSvgUrl(item, theme);

  if (svgUrl && failedUrl !== svgUrl) {
    return (
      <img
        src={svgUrl}
        alt={item}
        width={size}
        height={size}
        className={shouldInvertTechIconInDark(item) ? "dark:invert" : undefined}
        onError={() => setFailedUrl(svgUrl)}
      />
    );
  }
  return (
    <PortfolioIcon
      name={getTechIconName(item)}
      size={size}
      className="text-accent"
    />
  );
}
