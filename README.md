# Neon Pulse Festival (TW-V1)

Promotional single-page site for a fictional music festival, built with Vue 3 and Tailwind CSS. It includes a full-screen hero, a live countdown, an artist lineup, a tabbed schedule, ticket cards and a footer with social links.

## Installation and usage

```bash
pnpm install
pnpm dev
```

Production build: `pnpm build`, then `pnpm preview`.

## Stack

- Vue 3 with Single File Components and `<script setup>`
- Tailwind CSS 4 via `@tailwindcss/vite`
- Vite

## Component structure

```
src/
  App.vue                     page composition
  data/festival.js            static data: festival, artists, schedule, tickets, socials
  components/
    HeroSection.vue           full-screen gradient header
      CountdownTimer.vue      days/hours/minutes/seconds (ref, onMounted, onUnmounted, setInterval)
    LineupSection.vue         artist grid (v-for)
      ArtistCard.vue
    ScheduleSection.vue       day tabs and event list
    TicketsSection.vue        ticket grid (v-for)
      TicketCard.vue          recommended ticket highlighted with :class
    FooterSection.vue         social links
```

Data flows from `data/festival.js` to the section components, which pass each item to its card through props.

## Code origin

The code was written with the help of Claude (by Anthropic) and reviewed by the author.