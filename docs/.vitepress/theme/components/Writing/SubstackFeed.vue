<script setup>
import posts from "../../../data/posts.json";

// Posts grouped by year, newest first
const postsByYear = [];
for (const post of posts) {
  const year = post.isoDate.slice(0, 4);
  const current = postsByYear.at(-1);
  if (current?.year === year) current.posts.push(post);
  else postsByYear.push({ year, posts: [post] });
}

// Fixed time zone, so the built page and the browser show the same date.
const formatDate = (isoDate) =>
  new Date(isoDate).toLocaleDateString("en-US", {
    year: "numeric",
    month: "long",
    day: "numeric",
    timeZone: "UTC",
  });
</script>

<template>
  <div class="substack-feed">
    <section
      v-for="group in postsByYear"
      :key="group.year"
      class="year-group"
      :aria-labelledby="`year-${group.year}`"
    >
      <h3 :id="`year-${group.year}`" class="year-heading">{{ group.year }}</h3>

      <details v-for="post in group.posts" :key="post.link" class="entry">
        <summary class="entry-summary">
          <div>
            <h4 class="entry-title">{{ post.title }}</h4>

            <div class="entry-meta">
              <time :datetime="post.isoDate">{{ formatDate(post.isoDate) }}</time>
            </div>
          </div>

          <svg class="chevron" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true">
            <path d="M6 9l6 6 6-6"/>
          </svg>
        </summary>

        <div class="entry-content">
          <p v-if="post.excerpt" class="description">{{ post.excerpt }}</p>

          <!-- Lazy, so it only loads once the entry is open -->
          <img
            v-if="post.imageUrl"
            :src="post.imageUrl"
            alt=""
            class="post-image"
            loading="lazy"
          />

          <div class="links">
            <a
              :href="post.link"
              target="_blank"
              rel="noopener"
              class="entry-link"
              :aria-label="`Read ${post.title} on Substack`"
            >
              Read on Substack →
            </a>
          </div>
        </div>
      </details>
    </section>

    <div class="substack-cta">
      <a
        href="https://rahulrumalla.substack.com/"
        target="_blank"
        rel="noopener"
        class="button"
      >
        View All Posts on Substack
      </a>
    </div>
  </div>
</template>

<style scoped src="../entries.css"></style>

<style scoped>
.substack-feed {
  max-width: 900px;
  margin: 0 auto;
  padding-top: 2rem;
}

.post-image {
  max-width: 100%;
  max-height: 480px; /* Never cropped, because some images contain text */
  border-radius: var(--radius-lg);
  box-shadow: var(--shadow-lg);
}

.substack-cta {
  margin-top: 3rem;
  padding-top: 2.5rem;
  border-top: 1px solid var(--vp-c-divider);
  text-align: center;
}

.button {
  display: inline-block;
  padding: var(--space-12) var(--space-24);
  background: var(--accent);
  color: var(--on-accent);
  text-decoration: none;
  border-radius: var(--radius-sm);
  font-weight: 600;
  font-size: var(--font-size-base);
  transition: background-color 0.2s;
}

.button:hover {
  background: var(--accent-hover);
  color: var(--on-accent);
}

.button:active {
  background: var(--accent-pressed);
}
</style>
