# Publishing content

Every change to the site's text is a Markdown file under `content/`. A person approves it before it goes live.

1. Add or edit a file on a branch.
2. Open a pull request.
3. The `check` action validates the fields and builds the site.
4. A maintainer reviews the date, time and place, then merges.
5. Render deploys.

Bots may change files under `content/` only. Name dated files `YYYY-MM-DD-short-title.md`.
Run `npm run validate` to check your files.

## Events: `content/events/`

```yaml
---
title: January meeting
type: meeting        # meeting, course, workshop or public
date: 2027-01-11
time: "18:00"        # 24-hour, Eastern, in quotes
location: Striplin Terrace Methodist Church   # or Oxbow Meadows, or ""
status: scheduled    # or cancelled, moved
summary: Topic to be announced
---
```

Without a file, the site shows the second Monday at 6:00 PM with the location "to be confirmed".
A `meeting` file replaces that for its month. Use an exact location name to show the address and map.

## Updates, resources, newsletters

`content/updates/`, `content/resources/`, `content/newsletters/`

```yaml
---
title: Post title
date: 2027-01-05
excerpt: One or two sentences for listing pages.
author: CVBA Board
---
```

## Alerts: `content/alerts/`

Shown at the top of the home page until the expiry date. The text below the fields is the message.

```yaml
---
title: Yellow-legged hornet sighting reported
level: warning       # info, warning or danger
expires: 2027-01-31
link: https://agr.ga.gov
---
Report sightings to the Georgia Department of Agriculture.
```

## Pages: `content/pages/`

`title` and `description` fields, then the page text. Do not rename these files.
