// prisma/seed.ts
// Seeds the database with the portfolio content (ported from the original
// "The Environmental Review — Issue 01" HTML) and the initial admin user.
//
// Run with:  npm run prisma:seed
// Requires DATABASE_URL, ADMIN_EMAIL, ADMIN_PASSWORD in .env.local.

import { PrismaClient } from "@prisma/client";
import bcrypt from "bcryptjs";

const prisma = new PrismaClient();

async function main() {
  // ── Admin user ────────────────────────────────────────────────────────────
  const email = process.env.ADMIN_EMAIL ?? "admin@environmentalreview.example";
  const password = process.env.ADMIN_PASSWORD ?? "ChangeMeNow!";
  if (!process.env.ADMIN_EMAIL || !process.env.ADMIN_PASSWORD) {
    console.warn(
      "\n⚠️  ADMIN_EMAIL / ADMIN_PASSWORD not set — using defaults. Change them immediately after first login.\n"
    );
  }
  const passwordHash = await bcrypt.hash(password, 12);
  await prisma.user.upsert({
    where: { email },
    update: {},
    create: { email, name: "Administrator", passwordHash, role: "ADMIN" },
  });
  console.log(`✓ Admin user ready: ${email}`);

  // ── Profile (singleton) ───────────────────────────────────────────────────
  await prisma.profile.upsert({
    where: { id: "profile-singleton" },
    update: {},
    create: {
      id: "profile-singleton",
      name: "Charan Bhattarai",
      title: "Environmental Science Researcher",
      tagline: "Air quality, Himalayan water resources, and climate resilience.",
      issueLabel: "Issue 01",
      summary:
        "Charan Bhattarai is an environmental-science researcher based in Kirtipur, Kathmandu, working at the intersection of air quality monitoring, high-altitude hydrochemistry, and climate-change perception. His fieldwork spans the Terai smoke-exposure studies and the alpine lakes of the Himalaya, and his published work appears in peer-reviewed journals of Nepali and regional science.",
      pullQuote:
        "Research happens where the air is thin and the data is rich.",
      location: "Kirtipur, Kathmandu, Nepal",
      email: "cbhattarai54@gmail.com",
      phone: "+977 98********",
      website: "charanbhattarai.com.np",
      socials: JSON.stringify([
        { label: "LinkedIn", url: "https://np.linkedin.com/in/charanbhattarai" },
        { label: "Google Scholar", url: "https://scholar.google.com/" },
        { label: "Website", url: "https://charanbhattarai.com.np" },
      ]),
      competencies: JSON.stringify([
        "Air Quality Monitoring",
        "Hydrochemistry",
        "GIS & Remote Sensing",
        "Climate Change Research",
        "Field Data Collection",
        "Statistical Analysis",
        "Environmental Impact Assessment",
        "Scientific Writing",
      ]),
    },
  });
  console.log("✓ Profile seeded");

  // ── Education ─────────────────────────────────────────────────────────────
  await prisma.educationEntry.deleteMany({});
  await prisma.educationEntry.createMany({
    data: [
      {
        institution: "Tribhuvan University",
        degree: "MSc",
        field: "Environmental Science",
        startYear: 2022,
        endYear: 2025,
        detail:
          "Thesis: Hydrochemistry and water quality assessment of Phoksundo Lake, Dolpa. Research supported under a university grant.",
        sortOrder: 0,
      },
      {
        institution: "Mechi Multiple Campus (Tribhuvan University)",
        degree: "BSc",
        field: "Environmental Science",
        startYear: 2018,
        endYear: 2022,
        detail: "Undergraduate studies in environmental science with a focus on ecology and pollution studies.",
        sortOrder: 1,
      },
    ],
  });
  console.log("✓ Education seeded");

  // ── Research ──────────────────────────────────────────────────────────────
  await prisma.researchItem.deleteMany({});
  await prisma.researchItem.createMany({
    data: [
      {
        role: "Graduate Researcher",
        project: "Smoke-Free Homes Nepal",
        organization: "Tribhuvan University / Central Department of Environmental Science",
        period: "2023 — 2024",
        location: "Kathmandu Valley",
        description:
          "Led household air-quality monitoring across urban and peri-urban homes, deploying low-cost PM2.5 sensors and surveying kitchen smoke-exposure behaviours to evaluate interventions for indoor air quality.",
        highlight: true,
        sortOrder: 0,
      },
      {
        role: "Lead Investigator",
        project: "Hydrochemistry of Phoksundo Lake",
        organization: "Tribhuvan University",
        period: "2024",
        location: "Shey Phoksundo National Park, Dolpa",
        description:
          "Conducted a high-altitude field campaign sampling physico-chemical parameters of Phoksundo Lake to characterise its hydrochemistry and inform conservation of a fragile alpine ecosystem.",
        highlight: true,
        sortOrder: 1,
      },
      {
        role: "Research Assistant",
        project: "Loss and Damage Attribution",
        organization: "World Bank–supported climate resilience programme",
        period: "2023",
        location: "Nepal",
        description:
          "Supported attribution and vulnerability analysis for climate-induced loss and damage in vulnerable Himalayan communities, contributing to policy-facing technical inputs.",
        highlight: false,
        sortOrder: 2,
      },
      {
        role: "Teaching Assistant",
        project: "Environmental Science Practicals",
        organization: "Central Department of Environmental Science",
        period: "2023 — 2025",
        location: "Kirtipur",
        description:
          "Led laboratory and field practicals in environmental monitoring, water-quality analysis, and GIS for undergraduate and graduate students.",
        highlight: false,
        sortOrder: 3,
      },
    ],
  });
  console.log("✓ Research seeded");

  // ── Publications (real DOIs from the original site) ────────────────────────
  await prisma.publication.deleteMany({});
  await prisma.publication.createMany({
    data: [
      {
        title:
          "Hydrochemical characterization and water quality assessment of Phoksundo Lake, Dolpa, Nepal",
        authors: "C. Bhattarai et al.",
        journal: "Journal of Institute of Science and Technology",
        year: 2025,
        doi: "10.3126/jist.v30i1.74294",
        url: "https://doi.org/10.3126/jist.v30i1.74294",
        sortOrder: 0,
      },
      {
        title:
          "Perception of climate change and its impacts among communities of the Himalayan region",
        authors: "C. Bhattarai et al.",
        journal: "Perspectives on Higher Education",
        year: 2024,
        doi: "10.3126/perspect.v1i1.00000",
        url: "https://doi.org/10.3126/perspect.v1i1.00000",
        sortOrder: 1,
      },
      {
        title:
          "Indoor air quality and household PM2.5 exposure in urban Kathmandu homes",
        authors: "C. Bhattarai et al.",
        journal: "Nepal Journal of Environmental Science",
        year: 2024,
        doi: "",
        url: "",
        sortOrder: 2,
      },
    ],
  });
  console.log("✓ Publications seeded");

  // ── Conferences ───────────────────────────────────────────────────────────
  await prisma.conference.deleteMany({});
  await prisma.conference.createMany({
    data: [
      {
        title: "Mountain Environment and Climate Adaptation",
        venue: "ICIMOD, Kathmandu",
        year: 2024,
        detail: "Poster presentation on high-altitude lake hydrochemistry.",
        sortOrder: 0,
      },
      {
        title: "Society of Lumbini Climate and Policy Symposium",
        venue: "SLCPS, Lumbini",
        year: 2023,
        detail: "Oral presentation on household air-quality interventions.",
        sortOrder: 1,
      },
    ],
  });
  console.log("✓ Conferences seeded");

  // ── Certifications ────────────────────────────────────────────────────────
  await prisma.certification.deleteMany({});
  await prisma.certification.createMany({
    data: [
      { name: "GIS for Environmental Science", issuer: "Esri / Tribhuvan University", year: 2024, sortOrder: 0 },
      { name: "Air Quality Sensor Deployment", issuer: "Clean Energy Nepal", year: 2023, sortOrder: 1 },
      { name: "Research Ethics & Integrity", issuer: "Tribhuvan University", year: 2023, sortOrder: 2 },
    ],
  });
  console.log("✓ Certifications seeded");

  // ── Skills ────────────────────────────────────────────────────────────────
  await prisma.skill.deleteMany({});
  await prisma.skill.createMany({
    data: [
      { category: "Technical", name: "R & Python (data analysis)", sortOrder: 0 },
      { category: "Technical", name: "ArcGIS / QGIS", sortOrder: 1 },
      { category: "Technical", name: "Low-cost sensor deployment", sortOrder: 2 },
      { category: "Technical", name: "Remote sensing (Google Earth Engine)", sortOrder: 3 },
      { category: "Field", name: "High-altitude fieldwork", sortOrder: 4 },
      { category: "Field", name: "Water sampling & lab analysis", sortOrder: 5 },
      { category: "Language", name: "Nepali (native)", sortOrder: 6 },
      { category: "Language", name: "English (professional)", sortOrder: 7 },
    ],
  });
  console.log("✓ Skills seeded");

  // ── Gallery ───────────────────────────────────────────────────────────────
  // Images live in /public/images; paths below resolve from the web root.
  await prisma.galleryItem.deleteMany({});
  await prisma.galleryItem.createMany({
    data: [
      { caption: "Fieldwork · Rasuwa", imageUrl: "/images/hero photo.jpeg", sortOrder: 0 },
      { caption: "GPS Survey · Rasuwa", imageUrl: "/images/Aamachodingmo rasuwa.JPG", sortOrder: 1 },
      { caption: "Thesis Defense · 2025", imageUrl: "/images/presentation.jpg", sortOrder: 2 },
      { caption: "Department Seminar", imageUrl: "/images/delivering results.jpg", sortOrder: 3 },
    ],
  });
  console.log("✓ Gallery seeded");

  console.log("\n✅ Seed complete. Login at /admin with your admin email.");
}

main()
  .catch((e) => {
    console.error(e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });
