// Checks required fields in every Markdown file under content/. Runs before each build.
import fs from "fs";
import path from "path";
import matter from "gray-matter";

const isDate = (v) => {
  const s = v instanceof Date ? v.toISOString().slice(0, 10) : String(v);
  return /^\d{4}-\d{2}-\d{2}$/.test(s) && !Number.isNaN(Date.parse(s)) && new Date(s).toISOString().startsWith(s);
};
const isTime = (v) => typeof v === "string" && /^([01]\d|2[0-3]):[0-5]\d$/.test(v);
const isText = (v) => typeof v === "string" && v.trim() !== "";
const oneOf = (...values) => (v) => values.includes(v);
const optional = (check) => (v) => v === undefined || check(v);

const post = { title: isText, date: isDate, excerpt: isText };
const RULES = {
  updates: post,
  resources: post,
  newsletters: post,
  events: {
    title: isText,
    date: isDate,
    time: isTime,
    location: (v) => typeof v === "string",
    status: oneOf("scheduled", "cancelled", "moved"),
    type: optional(oneOf("meeting", "course", "workshop", "public")),
    summary: isText,
  },
  pages: { title: isText, description: isText },
  alerts: { title: isText, expires: isDate, level: optional(oneOf("info", "warning", "danger")) },
};

const errors = [];
const meetingMonths = new Map();
for (const [folder, rules] of Object.entries(RULES)) {
  const dir = path.join("content", folder);
  if (!fs.existsSync(dir)) continue;
  for (const name of fs.readdirSync(dir)) {
    if (name.startsWith(".") || name.endsWith(".template")) continue;
    const file = path.join(dir, name);
    if (!name.endsWith(".md")) {
      errors.push(`${file}: file name must end in .md`);
      continue;
    }
    let data;
    try {
      data = matter(fs.readFileSync(file, "utf-8")).data;
    } catch (error) {
      errors.push(`${file}: ${error.message}`);
      continue;
    }
    for (const [field, check] of Object.entries(rules)) {
      if (!check(data[field])) errors.push(`${file}: missing or invalid "${field}"`);
    }
    if (folder === "events" && (data.type ?? "meeting") === "meeting" && isDate(data.date)) {
      const month = new Date(data.date).toISOString().slice(0, 7);
      if (meetingMonths.has(month)) errors.push(`${file}: second meeting for ${month} (see ${meetingMonths.get(month)})`);
      meetingMonths.set(month, file);
    }
  }
}

if (errors.length) {
  console.error(errors.join("\n"));
  process.exit(1);
}
console.log("Content OK");
