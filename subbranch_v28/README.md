# SDIC Lab Website (second design)

A second, separate design of the website of the Semiconductor Devices and Integrated Circuits Laboratory (SDIC Lab), Department of Electrical and Electronic Engineering, United International University. It uses the same content as the first website (`SNRomon27/UIU_EEE_Reseach_Website`): the same papers, people, photos and text.

The layout takes ideas from a modern university research-laboratory website: a dark hero with animated signal waves, headlines that mix light and bold words, a dark focus section with numbered pillars, publication tiles, a people grid with filters and search, and a dark footer. No code, text, images, logos or names from that website are used. The colours (warm near-black, cream and UIU orange), the typeface (Plus Jakarta Sans), the animations and all content are this group's own.

**To change the content, edit `data.js` only.** The other files are the design.

---

## Pages

| Page | File | What it shows |
|------|------|---------------|
| Home | `index.html` | Hero with the two latest papers, About us, Research focus, Recent publications (tiles), Ongoing research, People, Join the group |
| Research -> Ongoing Research | `ongoing.html` | Three segments: Ongoing projects, Under review and Accepted (buttons with counts, also 0), filter buttons by focus area, project tiles ("View details" opens a short overview and the authors), focus areas |
| Profile (opens from "View profile") | `profile.html?m=<name-slug>` | A member's full page in a new tab: whole photo, full biography and profile links |
| Research -> Publications | `publications.html` | All papers, newest first: filter by type, search, more papers load as you scroll, Read more, View paper, Cite |
| Team | `team.html` | Supervisor, Research Assistants, Undergraduate Researchers (filters and search); click a person to read the full profile |

---

## Editing `data.js`

`data.js` has the same sections as in the first website (GROUP, SUPERVISOR, MEMBERS, PAPERS), so an entry can be copied from one website to the other. Each section has a template at its end.

Fields used only by this design (all in the `GROUP` section):

- `heroTitle`: the big headline on the home page. Words between `**` and `**` are shown in bold, e.g. `"Designing **low-power** analog circuits"`.
- `heroText`: the short line under the headline (`**` also works here).
- `focusStatement`: the large statement in the "Research focus" section.
- `affiliations[].logo`: a logo file in `images/logos/`, shown in the footer.

- `credits`: the "Designed by ..." line in the footer. Each person is `{ name: "<member name exactly as in MEMBERS>", show: "<short name shown>" }`; clicking a name opens that person's profile page in a new tab. Remove the `credits` block to hide the line.

The **status** of an ongoing project decides its segment on the Ongoing page: a status containing "Accepted" goes to **Accepted**, one containing "Under review" goes to **Under review**, anything else (e.g. "Writing", "In progress") stays in **Ongoing projects**. Change the status and the project moves by itself.

Ongoing projects (`papers` with `type: "ongoing"`) appear as tiles in the order they are written in `data.js`. Each one can have:
- `description`: one line shown on the tile.
- `overview`: the short abstract shown by **View details**.
- `contributions`: who did what, shown by **View details**, e.g. `[{ name: "Rifatuzzaman Apu", role: "Circuit design and simulation" }]`. While it is empty, the pop-up lists the authors instead.
- `venue`: e.g. `"ICECE (Accepted)"`.
- `short`: a short name for the project index at the top of the Ongoing page.
- `areas`: the focus areas the project belongs to (titles from `group.areas`); used by the filter buttons. A status containing "Accepted" is shown in green.
- In `title`, `description` and `overview`, `_{...}` is shown as a subscript, e.g. `MoS_{2}` or `g_{m}/I_{D}`.

Fields from the first design that this design does not use: `heroSlides`, `teamBanner`, `interests`, `showWhere`. They can stay; they are simply ignored.

Team page groups are chosen automatically (Supervisor, Research Associates, Research Assistants, Undergraduate Researchers, any other custom group, Alumni; the Home page row follows the same order). Details: the supervisor, then everyone whose `role` contains "Assistant" (Research Assistants), then everyone else (Undergraduate Researchers). To put someone in a different group, add `group: "Group name"` to their entry. `status: "alumni"` moves a person to Alumni.

By default a photo is cropped to a square. Add `photoFull: true` to a person to show their photo whole, in its original proportions, fitted inside the same square box (nothing is cropped or zoomed). In the profile pop-up it is shown at its full size.

Photos go in `images/team/` and paper thumbnails (first page of the paper) in `images/papers/`. Write the file name with its folder, e.g. `photo: "team/full-name.jpg"`.

---

## How to open the website

The site is plain HTML, CSS and JavaScript. Nothing to install or build.

**On your computer (quickest)**

1. Download the repository: **Code** -> **Download ZIP**, then extract the ZIP to a folder.
2. Double-click `index.html`.

**With a local web server (closest to the real site)**

```bash
git clone https://github.com/SNRomon27/UIU_research_website_2nd.git
```

```bash
cd UIU_research_website_2nd
```

```bash
python3 -m http.server 8000
```

Then open http://localhost:8000 in the browser. Press **Ctrl+C** in the terminal to stop the server.

**Permanent preview link (GitHub Pages)**

The GitHub Action in `.github/workflows/preview.yml` copies every pushed branch to a `gh-pages` branch, so each branch gets its own address and `latest/` always shows the most recent push. To turn it on: **Settings** -> **Pages** -> **Deploy from a branch** -> `gh-pages`, folder `/ (root)`.

Note: GitHub Pages for a **private** repository needs a paid GitHub plan (Pro, Team or Enterprise). On a free plan, use one of the two ways above, or make the repository public.

---

## The "Last updated" date

The date in the footer is set automatically. A GitHub Action (`.github/workflows/last-updated.yml`) runs every time something is pushed or merged into `main` and writes that day's date (Dhaka time) into `lastUpdated` in `data.js`. It adds a small commit called "Update last-updated date to ..." on `main`. Do not edit `lastUpdated` by hand.

## How changes are made

Every update goes to a new branch named `subbranch_v1`, `subbranch_v2`, `subbranch_v3`, and so on, for review. A branch is merged into `main` only after it has been checked and approved.

---

## Rules

- This website shows names, photos and email addresses. Only add information that the person agrees to show.
- No personal phone numbers.
- Keep the quotes `" "`, commas `,` and brackets `{ } [ ]` in `data.js` exactly as in the examples. One missing comma can stop the page from loading; the page then says which line to check.
