<script setup>
import projects from "../../../data/projects.json";

// Projects grouped by year, newest first
const projectsByYear = [];
for (const project of [...projects].sort((a, b) => b.year.localeCompare(a.year))) {
  const current = projectsByYear.at(-1);
  if (current?.year === project.year) current.projects.push(project);
  else projectsByYear.push({ year: project.year, projects: [project] });
}
</script>

<template>
  <div class="project-list">
    <section
      v-for="group in projectsByYear"
      :key="group.year"
      class="year-group"
      :aria-labelledby="`year-${group.year}`"
    >
      <h2 :id="`year-${group.year}`" class="year-heading">{{ group.year }}</h2>

      <details v-for="project in group.projects" :key="project.id" class="entry">
        <summary class="entry-summary">
          <div>
            <h3 class="entry-title">{{ project.title }}</h3>

            <div class="entry-meta">
              <span>{{ project.kind }}</span>
            </div>
          </div>

          <svg class="chevron" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true">
            <path d="M6 9l6 6 6-6"/>
          </svg>
        </summary>

        <div class="entry-content">
          <p class="description">{{ project.description }}</p>

          <div class="links">
            <a
              v-for="link in project.links"
              :key="link.url"
              :href="link.url"
              target="_blank"
              rel="noopener"
              class="entry-link"
            >
              {{ link.label }} →
            </a>
          </div>
        </div>
      </details>
    </section>
  </div>
</template>

<style scoped src="../entries.css"></style>

<style scoped>
.project-list {
  max-width: 900px;
  margin: 0 auto;
  padding-top: 2rem;
}
</style>
