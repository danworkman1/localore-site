# Localore Landing Page & Support Site

This is the landing page and support site for the **Localore** iOS app, built with **Astro 6** and hosted on **Cloudflare Pages**.

Localore is an AI-powered app that generates stories about your current surroundings and reads them aloud — covering local history, culture, flora, and things to see.

## Features

- **Home / App Overview**: Highlights Localore's key features.
- **Privacy Policy**: Covers location data, account info, and subscription handling — meeting Apple App Store requirements.
- **Support**: FAQ and contact options tailored to Localore.
- **Contact Form**: Integrated via Astro API routes (Cloudflare Functions) with Cloudflare Turnstile bot protection and Resend for email delivery.

## Setup & Development

1. **Install dependencies:**
   ```bash
   eval "$(/opt/homebrew/bin/fnm env)" && pnpm install
   ```

2. **Run locally:**
   ```bash
   eval "$(/opt/homebrew/bin/fnm env)" && pnpm dev
   ```

3. **Build for production:**
   ```bash
   eval "$(/opt/homebrew/bin/fnm env)" && pnpm build
   ```

## Assets

- Replace `public/logo.png` with the Localore app logo.
- Replace `public/favicon.svg` and `public/favicon.ico` with the Localore favicon.

## Cloudflare Setup

See [BUILD.md](./BUILD.md) for step-by-step instructions to connect this site to Cloudflare Pages and configure the contact form.
