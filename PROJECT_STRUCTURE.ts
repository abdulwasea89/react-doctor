/**
 * React Doctor - Project Structure Documentation
 *
 * This file provides a comprehensive overview of the repository's structure,
 * the purpose of each folder/file, and how to recreate this project.
 */

interface FileEntry {
  name: string;
  description: string;
}

interface DirectoryEntry {
  name: string;
  description: string;
  contents?: (FileEntry | DirectoryEntry)[];
}

export const PROJECT_STRUCTURE: DirectoryEntry = {
  name: "react-doctor",
  description: "Root directory of the React Doctor monorepo",
  contents: [
    {
      name: ".ami",
      description: "Custom skills and instructions for the 'Ami' coding agent.",
      contents: [
        {
          name: "skills",
          description: "Contains specific best-practice guidelines (markdown) that Ami uses to analyze code.",
        }
      ]
    },
    {
      name: ".changeset",
      description: "Configuration for 'Changesets', a tool for managing versioning and changelogs in monorepos.",
    },
    {
      name: ".github",
      description: "GitHub-specific configurations, including CI/CD workflows (GitHub Actions).",
    },
    {
      name: "assets",
      description: "Static assets such as logos and images used in READMEs and documentation.",
    },
    {
      name: "packages",
      description: "Main workspace containing the project's packages.",
      contents: [
        {
          name: "react-doctor",
          description: "The core CLI tool and API. Analyzes React codebases for issues.",
          contents: [
            { name: "src/plugin", description: "Contains the actual linting rules categorized by type (security, performance, etc.)." },
            { name: "src/utils", description: "Highly modular utility functions (one-per-file) used by the CLI and API." },
            { name: "src/cli.ts", description: "Entry point for the command-line interface, handles arguments via commander." },
            { name: "src/index.ts", description: "Public API entry point for programmatic usage." },
            { name: "src/scan.ts", description: "Orchestrates the scanning process (lint + dead code)." },
            { name: "src/types.ts", description: "Global TypeScript interfaces and types for the package." },
            { name: "src/constants.ts", description: "Magic numbers and shared constants." },
            { name: "package.json", description: "Package-specific dependencies and metadata." },
            { name: "tsconfig.json", description: "Package-specific TS config (extends root)." },
            { name: "tsdown.config.ts", description: "Build configuration using tsdown." },
            { name: "tests/", description: "Unit and integration tests using vitest." }
          ]
        },
        {
          name: "website",
          description: "The marketing and results-sharing website built with Next.js.",
          contents: [
            { name: "src/app", description: "Next.js App Router directory for pages and API routes." },
            { name: "src/components", description: "Reusable UI components for the website." },
            { name: "public", description: "Static assets for the web server." },
            { name: "next.config.ts", description: "Next.js framework configuration." },
            { name: "package.json", description: "Website-specific dependencies." }
          ]
        }
      ]
    },
    {
      name: "skills",
      description: "External-facing 'skills' that can be installed into other coding agents (e.g., Cursor, Claude Code).",
    },
    {
      name: "action.yml",
      description: "Defines the React Doctor GitHub Action, allowing users to run scans in their CI pipelines.",
    },
    {
      name: "package.json",
      description: "Root package configuration, defines monorepo scripts and workspace-wide dependencies.",
    },
    {
      name: "pnpm-workspace.yaml",
      description: "Defines the pnpm workspace members (the 'packages' folder).",
    },
    {
      name: "tsconfig.json",
      description: "Base TypeScript configuration shared across the monorepo.",
    },
    {
      name: "AGENTS.md",
      description: "Instructions and rules specifically for AI coding agents working on this repository.",
    },
    {
      name: ".gitignore",
      description: "Specifies intentionally untracked files to ignore (e.g., node_modules, dist).",
    },
    {
      name: ".npmrc",
      description: "Configuration file for npm/pnpm behavior.",
    },
    {
      name: ".oxlintrc.json",
      description: "Configuration for oxlint, a fast linting tool used in the project.",
    },
    {
      name: "LICENSE",
      description: "MIT License for the project.",
    },
    {
      name: "README.md",
      description: "Main documentation for the project, explains installation and usage.",
    },
    {
      name: "pnpm-lock.yaml",
      description: "Locked versions of all dependencies for reproducible builds.",
    }
  ]
};

/**
 * HOW TO MAKE THIS PROJECT
 *
 * To recreate a structure like this from scratch, follow these steps:
 */
export const CREATION_STEPS = [
  "1. Initialize Git: git init react-doctor",
  "2. Initialize pnpm workspace: Create 'pnpm-workspace.yaml' with 'packages: - packages/*'",
  "3. Create root package.json: pnpm init (then add 'private: true' and workspace scripts)",
  "4. Setup TypeScript: pnpm add -D typescript && npx tsc --init (at root)",
  "5. Create packages directory: mkdir packages",
  "6. Initialize react-doctor package: mkdir packages/react-doctor && cd packages/react-doctor && pnpm init",
  "   - Setup tsdown for bundling: pnpm add -D tsdown",
  "   - Add core logic in src/",
  "7. Initialize website package: npx create-next-app@latest packages/website --typescript --tailwind --eslint",
  "8. Setup Changesets: pnpm add -D @changesets/cli && pnpm changeset init (for automated versioning)",
  "9. Setup Linting: pnpm add -D oxlint oxfmt (Rust-based tools for extreme speed)",
  "10. Add GitHub Action: Create 'action.yml' and '.github/workflows' to automate scans on PRs.",
  "11. Setup Skills: Create 'skills/' and '.ami/' folders for AI agent integration."
];

/**
 * WHY ALL FOLDERS WORK
 *
 * - Monorepo (pnpm): Allows managing the CLI tool and its website in one repo, sharing types and code easily.
 * - .changeset: Automates the complex task of versioning multiple packages and generating changelogs.
 * - skills/: Separates the core logic (packages) from the distribution of AI-specific instructions (skills).
 * - src/utils in react-doctor: One-utility-per-file approach makes testing and maintenance very easy.
 */
