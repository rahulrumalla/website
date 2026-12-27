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
  border-radius: 12px;
  box-shadow:
    var(--shadow-lg),
    0 0 0 1px rgba(0, 0, 0, 0.05);
}

.substack-cta {
  margin-top: 3rem;
  padding-top: 2.5rem;
  border-top: 1px solid var(--vp-c-divider);
  text-align: center;
}

.button {
  display: inline-block;
  padding: 0.75rem 1.5rem;
  background: linear-gradient(
    180deg,
    var(--vp-c-brand-1) 0%,
    var(--vp-c-brand-3) 100%
  );
  box-shadow: var(--shadow-sm), inset 0 1px 0 rgba(255, 255, 255, 0.2);
  color: white;
  text-decoration: none;
  border-radius: var(--radius-sm);
  font-weight: 500;
  font-size: var(--font-size-base);
  transition: all 0.3s cubic-bezier(0.4, 0, 0.2, 1);
}

.button:hover {
  background: linear-gradient(
    180deg,
    var(--vp-c-brand-2) 0%,
    var(--vp-c-brand-1) 100%
  );
  color: white;
  box-shadow: var(--shadow-lg), var(--shadow-warm),
    inset 0 1px 0 rgba(255, 255, 255, 0.3);
  transform: translateY(-3px);
}

.button:active {
  transform: translateY(-1px);
  box-shadow: var(--shadow-sm);
}
</style>
