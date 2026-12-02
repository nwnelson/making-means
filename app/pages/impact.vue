<script lang="ts" setup>
import audiencePhoto from "~/assets/images/impact-audience.jpg";
import exhibitionPhoto from "~/assets/images/impact-exhibition.jpg";
import panelPhoto from "~/assets/images/impact-panel.jpg";

definePageMeta({ layout: false });

useHead({
  bodyAttrs: { class: "impact-route" },
  link: [
    {
      rel: "stylesheet",
      href: "https://fonts.googleapis.com/css2?family=Caveat:wght@400&family=Lato:wght@700;900&family=Poppins&display=swap",
    },
  ],
});

const description =
  "See how Making Means artwork sales supported an evening of art talks and an exhibition at The Oasis in Bulawayo.";

useSeoMeta({
  title: "Impact",
  description,
  ogTitle: "Impact | Making Means",
  ogDescription: description,
});

const fundingSteps = [
  {
    title: "Artwork contributed",
    description: "Zimbabwean artists living abroad contributed original artwork to the online exhibition and sale.",
  },
  {
    title: "Artwork sold",
    description: "Artwork sales generated funds for the project.",
  },
  {
    title: "Funds transferred",
    description: "Funds were transferred to The Oasis to support the event.",
  },
  {
    title: "Collaboration made possible",
    description: "The Oasis hosted an evening of art talks and an exhibition on 27 November 2026.",
  },
];

const financialSummary = [
  { label: "Total artwork sales proceeds", value: "$400" },
  { label: "Funds transferred to The Oasis", value: "$400" },
  { label: "Artworks sold", value: "1" },
  { label: "Date of transfer", value: "5/11/26" },
];
</script>

<template>
  <div class="impact-scroll" tabindex="0" role="region" aria-label="Impact page">
    <main class="impact-page">
      <h1>Impact</h1>

      <div class="impact-story">
        <section class="story-row" aria-labelledby="artwork-to-impact">
          <div class="opening-copy">
            <h2 id="artwork-to-impact">From Artwork To Impact</h2>
            <p>The 2026 Making Means pilot project explored how artwork created by Zimbabwean artists living abroad could generate resources for creative opportunities at home.</p>
            <p>Through an online exhibition and sale, funds were raised to support a collaborative event at The Oasis in Bulawayo, Zimbabwe.</p>
            <p>On 27 November 2026, The Oasis hosted an evening of art talks and an exhibition, bringing the project into a shared space for artistic expression and exchange.</p>
            <p>This page documents the journey from artwork sales to the event they helped make possible.</p>
          </div>
          <figure>
            <img :src="audiencePhoto" width="848" height="565" alt="A speaker addresses a seated audience at The Oasis">
            <figcaption>Event photography by Juju Abadia Fotos</figcaption>
          </figure>
        </section>

        <section class="story-row exchange" aria-labelledby="creative-exchange">
          <div>
            <h2 id="creative-exchange">From artwork sales to creative exchange</h2>
            <p>The Making Means model connects Zimbabwean artists living abroad with creative communities at home. Through the contribution and sale of artwork, resources are generated to support collaborative creative initiatives in Zimbabwe.</p>
            <p>The 2026 pilot project put this model into practice through a partnership with The Oasis in Bulawayo.</p>
            <dl class="funding-steps">
              <div v-for="step in fundingSteps" :key="step.title">
                <dt>{{ step.title }}</dt>
                <dd>{{ step.description }}</dd>
              </div>
            </dl>
          </div>
          <figure>
            <img :src="exhibitionPhoto" width="791" height="568" alt="Visitors look at artworks on display beside a staircase" loading="lazy">
            <figcaption>Event photography by Juju Abadia Fotos</figcaption>
          </figure>
        </section>

        <section class="story-row funds" aria-labelledby="where-funds-went">
          <div>
            <h2 id="where-funds-went">Where the funds went</h2>
            <p>The following summary outlines the funds generated through the 2026 online exhibition and sale, and their transfer to The Oasis in support of the project.</p>
          </div>
          <figure>
            <img :src="panelPhoto" width="781" height="277" alt="Three panelists seated in red armchairs during the art talks" loading="lazy">
          </figure>
        </section>
      </div>

      <section class="summary" aria-labelledby="financial-summary">
        <h2 id="financial-summary">2026 Financial Summary</h2>
        <dl>
          <div v-for="item in financialSummary" :key="item.label" class="summary-item">
            <dt>{{ item.label }}</dt>
            <dd>{{ item.value }}</dd>
          </div>
        </dl>
      </section>

      <section class="event" aria-labelledby="event-outcome">
        <h2 id="event-outcome">What the funds made possible</h2>
        <p>On 27 November 2026, The Oasis hosted an evening of art talks and an exhibition, bringing together artists, local creatives and the wider community.</p>
        <ImpactEventGallery />
      </section>
    </main>

    <EntryContactStrip />
  </div>
</template>

<style scoped>
:global(body.impact-route) {
  overflow: hidden;
}

:global(body.impact-route #__nuxt) {
  display: flex;
  flex-direction: column;
  height: 100dvh;
  overflow: hidden;
}

:global(body.impact-route .entry-header) {
  flex: 0 0 auto;
}

.impact-scroll {
  flex: 1;
  min-height: 0;
  overflow-y: auto;
}

.impact-scroll:focus-visible {
  outline: 2px solid #d4ba5b;
  outline-offset: -2px;
}

.impact-page {
  --impact-green: #172117;
  --impact-gold: #d4ba5b;
  --impact-section-gap: clamp(2.75rem, 4vw, 5rem);
  background: var(--impact-green);
  color: #fff;
  font-family: Poppins, Arial, sans-serif;
  font-size: clamp(1rem, 1.28vw, 1.625rem);
  line-height: 1.46;
  padding: clamp(2rem, 2.2vw, 3rem) 0 0;
}

.impact-page :is(h1, h2, p, figure, dl, dd) {
  margin: 0;
}

.impact-page h1 {
  margin-bottom: clamp(2.5rem, 3vw, 4rem);
  color: var(--impact-gold);
  font-size: clamp(2.75rem, 4.2vw, 5.25rem);
  font-weight: 400;
  line-height: 1;
  letter-spacing: 0.22em;
  text-align: center;
  text-indent: 0.22em;
  text-transform: uppercase;
}

.impact-page h2 {
  margin-bottom: 0.7em;
  font-family: Lato, Arial, sans-serif;
  font-size: clamp(1.5rem, 1.85vw, 2.35rem);
  font-weight: 900;
  line-height: 1.16;
}

.impact-story {
  width: min(86%, 108rem);
  margin-inline: auto;
}

.story-row {
  display: grid;
  grid-template-columns: minmax(0, 1fr) minmax(0, 1.075fr);
  gap: clamp(1.5rem, 3vw, 3.75rem);
  align-items: start;
}

.story-row + .story-row {
  margin-top: var(--impact-section-gap);
}

.story-row p + p,
.impact-page .funding-steps {
  margin-top: 1.5em;
}

.story-row img {
  display: block;
  width: 100%;
  height: auto;
}

.story-row figcaption {
  margin-top: 0.75em;
  font-size: 0.72em;
}

.story-row figcaption,
.opening-copy p:nth-of-type(odd),
.funding-steps dd,
.funds p,
.event p {
  color: var(--impact-gold);
}

.exchange figure {
  grid-area: 1 / 1;
}

.funding-steps dt {
  color: #fff;
  font-family: Lato, Arial, sans-serif;
  font-weight: 900;
  text-transform: uppercase;
}

.funding-steps div + div {
  margin-top: 0.15em;
}

.funds > div {
  align-self: center;
}

.funds h2 {
  text-transform: uppercase;
}

.summary,
.event {
  padding-inline: 1rem;
  text-align: center;
}

.summary,
.event {
  margin-top: var(--impact-section-gap);
}

.summary dl {
  display: grid;
  grid-template-columns: repeat(2, minmax(0, 1fr));
  gap: clamp(1.5rem, 3.3vw, 4rem) clamp(0.75rem, 2vw, 2.5rem);
  box-sizing: border-box;
  width: min(100%, 57vw, 71rem);
  margin: clamp(1.5rem, 2vw, 2.5rem) auto 0;
  padding: clamp(1rem, 2vw, 2.5rem);
  background: #fff;
  color: var(--impact-green);
}

.summary-item {
  display: flex;
  flex-direction: column-reverse;
  justify-content: flex-end;
  gap: 0.45em;
}

.summary dd {
  color: #8c7120;
  font-family: Caveat, cursive;
  font-size: clamp(3rem, 8vw, 10rem);
  font-variant-numeric: lining-nums;
  line-height: 1;
}

.event {
  padding-bottom: clamp(2.5rem, 6.5vw, 8rem);
}

.event p {
  max-width: 62ch;
  margin-inline: auto;
}

@media (max-width: 800px) {
  .impact-story {
    width: calc(100% - 2.5rem);
  }

  .story-row {
    grid-template-columns: minmax(0, 1fr);
  }

  .exchange figure {
    grid-area: auto;
  }

  .summary dl {
    width: min(100%, 40rem);
  }
}
</style>
