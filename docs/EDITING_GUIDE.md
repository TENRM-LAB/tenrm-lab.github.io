# How to edit the TENRM Lab website

This guide shows how to update the website's content directly on GitHub, in your web browser. You don't need to install anything.

- **Repository (the code):** https://github.com/TENRM-LAB/tenrm-lab.github.io
- **Live website:** https://tenrm-lab.github.io/

---

## Part 1 — One-time setup

1. Create a free account at https://github.com/signup.
2. Send your GitHub username to the website maintainer, who will invite you to the **TENRM-LAB** organization on GitHub.
3. Open the invitation email (or the 🔔 bell at the top right of github.com) and click **Accept invitation**.

You can now edit the site.

---

## Part 2 — Editing a file (the basic steps)

You'll use these steps for every change.

1. Go to https://github.com/TENRM-LAB/tenrm-lab.github.io.
2. Click into the **`src`** folder, then the **`data`** folder.
3. Click the file you want to change (see the table in Part 3).
4. Click the ✏️ **pencil icon** at the top right of the file.
5. Make your change. Copy an existing entry and change its text, rather than typing a new one from scratch.
6. Click the green **Commit changes…** button at the top right.
7. In the box that opens:
   - Write a short note on what you changed, e.g. `Add PhD student Somchai`.
   - Leave **"Commit directly to the main branch"** selected.
   - Click **Commit changes**.
8. Wait **2–3 minutes**, then refresh the live website to see your change.

> 💡 To check progress, click the **Actions** tab at the top of the repository. A yellow dot ● means the site is being built, a green tick ✓ means it is live, and a red cross ✗ means something went wrong (see Part 5).

---

## Part 3 — Which file to edit

| I want to change… | File (inside `src/data/`) |
| --- | --- |
| Lab leaders or students (Team page) | `people.ts` |
| Courses (Academic page) | `courses.ts` |
| Publications, theses, map pins (Dissemination page) | `dissemination.ts` |
| STEAM EDU, Carbon School, Training, Academic service (Social Engagement page) | `engagement.ts` |
| Partner institutions (Collaborators page) | `collaborators.ts` |
| Photos on the Home page | `home.ts` |
| Games: the cards on the Games page (title, topic, players, time, short intro) | `games/index.json` |
| Games: a game's full guide (sections, photos, document) | `games/content/01.json`, `02.json`, … |

Game pictures are in `public/games/images`. The original Word documents are too large for the website, so they are attached to the **game-documents** release of the repository (see 4.7).

---

## Part 4 — Copy-and-paste examples

### Three rules to follow

1. **Keep the punctuation exactly as shown.** Text goes inside single quotes `'like this'`, and every entry ends with a comma `,`.
2. **Every text has an English and a Thai version:** `{ en: 'English text', th: 'ข้อความภาษาไทย' }`. If you don't have the Thai text yet, put the English text in both.
3. **Apostrophes:** if your text contains an apostrophe (e.g. *Master's*), use the curly one `’` instead of the straight `'`. For example, write `Master’s`, not `Master's`.

---

### 4.1 Add a student (Team page)

Open `src/data/people.ts` and find this line:

```ts
export const students: Student[] = [];
```

Replace it with the list of students, one entry per line:

```ts
export const students: Student[] = [
  { name: { en: 'Somchai Jaidee', th: 'สมชาย ใจดี' }, level: 'phd', topic: { en: 'Forest restoration in Nan', th: 'การฟื้นฟูป่าในจังหวัดน่าน' } },
  { name: { en: 'Suda Rakpa', th: 'สุดา รักป่า' }, level: 'master' },
  { name: { en: 'Anan Meesuk', th: 'อนันต์ มีสุข' }, level: 'undergraduate' },
];
```

- `level` must be exactly one of: `'phd'`, `'master'` or `'undergraduate'`.
- `topic` is optional. Delete it if the student doesn't have one yet.
- To add more students later, add a new line **before** the `];` line.

---

### 4.2 Add a course (Academic page)

Open `src/data/courses.ts` and find:

```ts
export const courses: Course[] = [];
```

Replace it with:

```ts
export const courses: Course[] = [
  {
    code: '2302xxx',
    title: { en: 'Tropical Ecology', th: 'นิเวศวิทยาเขตร้อน' },
    level: { en: 'Undergraduate', th: 'ปริญญาตรี' },
    credits: 3,
    description: { en: 'Short description of the course.', th: 'คำอธิบายรายวิชาโดยย่อ' },
  },
];
```

`code`, `credits` and `description` are optional; delete any line you don't need. To add another course, copy everything from `{` to `},` and paste it below.

---

### 4.3 Add a publication (Dissemination page)

Open `src/data/dissemination.ts` and scroll down to the section for the type you want:

- `// ---------- Journal ----------`
- `// ---------- Conference ----------`
- `// ---------- Book ----------`
- `// ---------- Thesis ----------`

Paste a new line just below the section heading:

```ts
  { id: 'j-mypaper-2026', type: 'journal', title: 'Title of the paper', authors: 'A Author, P Dumrongrojwatthana', venue: 'Journal Name 12 (3), 45–60', year: 2026, leaders: ['pd'], tags: ['forest'], sites: ['nan'], url: 'https://doi.org/10.xxxx/xxxxx' },
```

What each part means:

| Part | What to put |
| --- | --- |
| `id` | Any short unique name with no spaces, e.g. `'j-birds-2026'`. It must not be the same as any other entry's `id`. |
| `type` | `'journal'`, `'conference'`, `'book'` or `'thesis'` |
| `leaders` | Which lab leaders are authors: `'pd'`, `'nrd'`, `'va'`, e.g. `['pd', 'nrd']`. Use `[]` for none. |
| `tags` | Topics. Choose from the list near the top of the file (`commod`, `games`, `forest`, `urban`, `birds`, `agro`, `coastal`, `herp`, `soil`, …). Use `[]` for none. |
| `sites` | Optional. Map pins, e.g. `['nan']` or `['bangkok']`. Choose from the `sites` list near the top of the file. |
| `partners` | Optional, e.g. `partners: ['cirad']`. Shown in the entry's details. |
| `url` | Optional. A link to the paper. Without it, the title links to the first file below, or else to a Google Scholar search. |
| `files` | Optional. PDFs kept on this website: a full paper, abstract, poster, slides or project proposal. See below. |

**To attach a paper, abstract or poster PDF** (for example from a conference):
1. Upload the PDF to the `public/dissemination` folder (**Add file → Upload files**). Use a short name with no spaces, e.g. `stt52-birds-poster.pdf`.
2. Add a `files` part to the entry. `kind` is `'paper'`, `'abstract'`, `'poster'`, `'slides'` or `'proposal'`:

```ts
files: [{ kind: 'paper', file: 'dissemination/stt52-birds-paper.pdf' }, { kind: 'poster', file: 'dissemination/stt52-birds-poster.pdf' }],
```

Each file appears as a button under the entry. A poster or slides can also show a small picture: upload a JPG or WebP image of it to the same folder and add `preview: 'dissemination/stt52-birds-poster.jpg'` inside its `{ … }`. Keep each PDF under 25 MB, the most GitHub accepts through the website.

**For a thesis**, also add `thesisLevel:` with one of `'dissertation'`, `'thesis'` or `'senior'`:

```ts
  { id: 't-student-2026', type: 'thesis', thesisLevel: 'senior', title: 'Senior project title', authors: 'Student Name', venue: 'Senior project, Department of Biology, Chulalongkorn University', year: 2026, leaders: ['nrd'], tags: ['birds'] },
```

**To add a new map location**, add a line to the `sites` list near the top of the file. The numbers are latitude and longitude, which you can copy from Google Maps by right-clicking a place:

```ts
  chiangmai: { name: { en: 'Chiang Mai', th: 'เชียงใหม่' }, lat: 18.7883, lng: 98.9853 },
```

Then use it in a publication as `sites: ['chiangmai']`.

---

### 4.4 Add details to a Social Engagement activity

Open `src/data/engagement.ts` and find the activity, for example:

```ts
      { id: 'steam-saraburi', title: { en: 'Saraburi Youth', th: 'เยาวชนสระบุรี' }, site: 'saraburi' },
```

Add a `summary` before the closing `}`:

```ts
      { id: 'steam-saraburi', title: { en: 'Saraburi Youth', th: 'เยาวชนสระบุรี' }, site: 'saraburi', summary: { en: 'What the activity is about.', th: 'รายละเอียดของกิจกรรม' } },
```

**Carbon School lessons:** find `items: []` in the Carbon School section and list the lessons:

```ts
      { id: 'carbon-course', title: { en: 'Course', th: 'หลักสูตร' }, items: [
        { en: 'Lesson 1: What is carbon?', th: 'บทที่ 1: คาร์บอนคืออะไร' },
        { en: 'Lesson 2: Trees and carbon', th: 'บทที่ 2: ต้นไม้กับคาร์บอน' },
      ] },
```

---

### 4.5 Add a collaborator

Open `src/data/collaborators.ts` and paste a new line above the final `];`:

```ts
  { id: 'kmutt', short: 'KMUTT', name: { en: 'King Mongkut’s University of Technology Thonburi', th: 'มหาวิทยาลัยเทคโนโลยีพระจอมเกล้าธนบุรี' }, country: thailand, kind: 'university', links: [] },
```

- `short` is the abbreviation shown in the small badge.
- `kind` is one of: `'university'`, `'research'`, `'school'`, `'public'` or `'private'`.
- `country` can be `thailand` or `france` (no quotes). For another country, write `{ en: 'Japan', th: 'ประเทศญี่ปุ่น' }`.

---

### 4.6 Add photos

**Step A — upload the photo**

1. In the repository, open the **`public`** folder.
2. Open **`team`** (for people) or **`home`** (for the Home page), click **Add file → Upload files**, drag in the photo, then click **Commit changes**.
   - **If the folder doesn't exist yet:** on your computer, put the photos in a folder named `team` (or `home`). Inside `public`, click **Add file → Upload files** and drag the **whole folder** onto the page. GitHub creates the folder for you.

Tips:
- Use short file names with no spaces or Thai characters, e.g. `pd.jpg` or `fieldwork-2025.jpg`.
- Keep photos under about 1 MB; resize large phone photos first.

**Step B — use the photo**

- *Lab leader photo:* in `src/data/people.ts`, add a `photo` line to that leader, e.g. below the `interests:` line:

  ```ts
      photo: 'team/pd.jpg',
  ```

- *Student photo:* add `photo: 'team/somchai.jpg'` to the student's entry.

- *Home page main photo:* in `src/data/home.ts`, change

  ```ts
  export const heroPhoto: string | undefined = undefined;
  ```

  to

  ```ts
  export const heroPhoto: string | undefined = 'home/hero.jpg';
  ```

- *Student-life photos:* in `home.ts`, add `photo: 'home/fieldwork.jpg'` to one of the four gallery entries.

---

### 4.7 Edit or add a game (Games page)

Game files are JSON, a slightly stricter format than the other data files: **use double quotes `"like this"`**, and put a comma between entries but **not after the last one**.

**Fix a word or a sentence:** open `src/data/games/index.json` (cards) or `src/data/games/content/<number>.json` (the full guide), find the text and change it. In the content files, Thai text under `"th"` contains HTML such as `<p>…</p>` — change only the words between the tags.

**Add a new game** (example: game 15):

1. **Pictures:** upload the cover and any photos to `public/games/images` (see 4.6, Step A). Use names like `15-cover.jpg`, `15-photo1.jpg`.
2. **Document:** in the repository, click **Releases** (right-hand side) → **game-documents** → the pencil (**Edit**) → drag the Word file into **Attach binaries** → **Update release**. Name the file `15.docx` first.
3. **Card:** open `src/data/games/index.json`, go to the end, and before the final `]` add a comma after the last `}` and then:

   ```json
   {
     "id": "15",
     "title": { "en": "Game name", "th": "ชื่อเกม" },
     "category": "forest",
     "cover": "15-cover.jpg",
     "coverFit": "cover",
     "players": { "en": "6–12 players", "th": "6–12 คน" },
     "time": { "en": "60 minutes", "th": "60 นาที" },
     "intro": { "en": "One sentence about the game.", "th": "คำอธิบายเกมหนึ่งประโยค" },
     "tags": [{ "en": "Forest", "th": "ป่าไม้" }],
     "keywords": "extra words people might search for"
   }
   ```

   `category` is one of `biodiversity`, `agriculture`, `water`, `forest`, `urban`. Use `"coverFit": "contain"` if the cover is a board or diagram that shouldn't be cropped.

4. **Guide:** in `src/data/games/content`, click **Add file → Create new file**, name it `15.json`, and paste:

   ```json
   {
     "id": "15",
     "research": { "en": "Research title", "th": "ชื่องานวิจัย" },
     "source": { "en": "Where the game comes from", "th": "ที่มา" },
     "sourceLang": "th",
     "en": {
       "overview": "A short summary.",
       "materials": ["Cards", "Board"],
       "play": ["Step one", "Step two"],
       "debrief": "Questions for the discussion."
     },
     "th": {
       "overview": "<p>สรุปเกม</p>",
       "materials": "<p>อุปกรณ์</p>",
       "play": "<p>วิธีการเล่น</p>",
       "debrief": "<p>แนวทางการสรุปผล</p>"
     },
     "photos": ["15-photo1.jpg"],
     "materialsImages": [],
     "document": "15.docx",
     "extraFiles": []
   }
   ```

5. Open `/games/15` on the website a few minutes later to check it.

---

## Part 5 — If something goes wrong

**The change doesn't appear on the website.**
Wait 3 minutes, then hard-refresh the page (**Ctrl + Shift + R** on Windows, **Cmd + Shift + R** on Mac).

**The Actions tab shows a red ✗.**
The website is **not broken**: the previous version stays online. Usually a quote `'` or comma `,` is missing. To fix it:
1. Click the red ✗ run, then click **build** to see the error. It usually names the file and line number.
2. Open that file, click ✏️, and compare your entry with the examples above.
3. Fix it and commit again.

**To undo a change completely:**
1. Open the file and click **History** (top right).
2. Find the version from before your change and click it.
3. Copy that text back into the file using ✏️, and commit.

If you're stuck, contact the website maintainer and include the link to the failed run in the Actions tab.

---

## Part 6 — Visitor statistics (GoatCounter)

The website counts visits with **GoatCounter**, a free statistics service. It uses no cookies and collects no personal data, so the site does not need a cookie banner.

**See the statistics:** open **https://tenrm.goatcounter.com** and sign in. It shows visits per page, where visitors came from (Google, Facebook, …), their country, and whether they use a phone or computer.

**Give other lab members access:** in GoatCounter, open **Settings → Users** and add their email address.

The account code `tenrm` is set in `src/lib/analytics.ts` (the line `export const goatcounterCode = 'tenrm';`). If you ever move to a new GoatCounter account, change it there. To stop counting, make it `''`.

Visits from your own computer still count. To leave them out, open **https://tenrm-lab.github.io/#toggle-goatcounter** once in each browser you use; a message confirms it. Opening the same address again turns counting back on.

**Counts shown on the website.** The footer shows the site's visits and downloads, and the Dissemination page shows the downloads for each file. They only appear after one setting is switched on: in GoatCounter open **Settings**, tick **Allow adding visitor counts on your website**, and click **Save**. GoatCounter refreshes the numbers every few hours. Visitors who use an ad blocker are not counted, so the real numbers are a little higher.

Downloads also appear in the GoatCounter dashboard under **Events**: `downloads` is all of them, and `download-…` is each file (game documents start with `download-game-`). Clicks on paper links to other websites are `opens` in total and `open-…` for each entry.

---

## Part 7 — Download form (who downloads the lab's work)

Before someone first downloads or opens a paper on the Dissemination page (a PDF on this site, a journal page or a Google Scholar search), the site can ask for their name, email, organisation and type of organisation. Each click then adds a row to a **private Google Sheet** that only the lab can open. The form stays switched off until the steps below are done.

> ⚠️ The form asks for details but does not lock the files: someone with a direct link to a PDF can still open it.

**Set it up (once, about 10 minutes):**
1. Sign in to the lab's Google account and create a new Google Sheet, for example **TENRM website downloads**.
2. In the Sheet, click **Extensions → Apps Script**. Delete the code that is there.
3. Open [`docs/download-form/Code.gs`](download-form/Code.gs) in this repository, copy all of it, paste it into Apps Script, and click 💾 **Save**.
4. Click **Deploy → New deployment**. Click the ⚙️ next to **Select type** and choose **Web app**. Set **Execute as: Me** and **Who has access: Anyone**, then click **Deploy**. Google asks you to allow access to your Sheets; allow it. (Google may show "Google hasn't verified this app": click **Advanced → Go to … (unsafe)**. It is your own script.)
5. Copy the **Web app URL** (it ends in `/exec`). In this repository, open `src/lib/downloads.ts` and paste it between the quotes of `export const downloadFormUrl = '';`. Commit. After the site rebuilds, the form appears.
6. Optional, to delete rows after 2 years automatically: in Apps Script, click ⏰ **Triggers → Add trigger**, choose `deleteOldRows`, **Time-driven**, **Month timer**, and save.

**See who downloaded:** open the Sheet. The **Downloads** tab has one row per download or paper opened, with the time, name, email, organisation, organisation type, purpose, whether they may be emailed, and the file. For a paper on another website, the File column holds its web address. Use **Data → Create a filter** to sort, or **Insert → Pivot table** to count downloads by organisation type.

**Privacy (PDPA).** The form tells visitors why the lab keeps their details, that only lab staff can see them, that they are deleted after 2 years, and who to email to see or delete them. That address is `privacyContact` in `src/lib/downloads.ts`. If someone asks to be deleted, find their rows in the Sheet and delete them. Share the Sheet only with lab staff.

**Change the questions.** The organisation types and purposes are listed in `src/lib/downloads.ts`. If you edit Code.gs later, click **Deploy → Manage deployments → ✏️ → Version: New version → Deploy**; the URL stays the same.

**Turn the form off:** make the URL empty again: `export const downloadFormUrl = '';`.

---

## Part 8 — Optional: ask for a review before publishing

To have someone check a change before it goes live, at step 7 of Part 2 choose **"Create a new branch for this commit and start a pull request"**, then click **Propose changes → Create pull request**. The site only updates after the maintainer clicks **Merge**.
