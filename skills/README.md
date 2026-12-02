# Skills for DES 198

Instructions you can give an AI coding agent, so it works the way this class
does. Optional. Nothing in the course requires them.

## design-system-screens

Takes your feature idea and your app's design system, and builds your screens
with it: a CSS file of the system's real colours, type and spacing, the
components your flow needs, one HTML file per screen, and an index page that
links them into a clickable prototype. It can then send them into Figma.

It asks you before it makes a design choice, and keeps a log of every choice
in `decisions.md`. That log is how you say where you used AI, which the course
asks for, and it is most of your Design decisions and Reflections sections.

### Install it

It is an Agent Skill: a folder with a `SKILL.md` in it. Download the
`design-system-screens` folder from this repo, then:

- **Claude Code.** Put the folder in `.claude/skills/` inside your project
  folder, so the file ends up at
  `.claude/skills/design-system-screens/SKILL.md`. Or put it in
  `~/.claude/skills/` to have it in every project.
- **Other agents** (Cursor, Codex, Gemini CLI, VS Code with Copilot and
  others) read the same format. Check your tool's docs for where its skills
  folder is.
- **Anything else.** Paste the contents of `SKILL.md` into the chat first.

### Start it

Open your agent in an empty folder for your project and say something like:

> Use the design-system-screens skill. My app is Reminders, the feature lets
> roommates take turns on chores, and the design system is Apple's iOS.

It will ask you eight questions before it builds anything. Answer them from your
research and your wireframes, and have two or three screenshots of the real
app ready.

## case-study-page

Builds your Project 1 case study website from your own material, in the nine
parts the project asks for, with video of your prototype instead of static
screens. It never invents research, quotes or numbers: if something is
missing, it leaves a visible gap and tells you. Install it the same way as
the one above, and start it with "Use the case-study-page skill."

## clean-case-study

The visual layer for a case study: a calm, editorial single page with one
column of writing, large captioned figures, a sticky side nav and a
metadata grid, in plain HTML and CSS. It carries its own type scale,
spacing and colour tokens, and refuses cards, gradients, shadows and emoji.
Use it after `case-study-page` has the words in place, or on any project
write-up. Start it with "Use the clean-case-study skill."

## product-page

Takes you from a rough idea for a physical product to a finished product
website, where one 3D object changes as you scroll and each stop explains one
thing about it. It starts by helping you find and pressure-test the idea, then
plans the story, picks a look that fits your object, builds the page, checks
it on desktop and phone, and puts it on GitHub so you can deploy it.

The design of the object is yours. The skill does not generate it. Bring a 3D
model from Blender or CAD, clean front and back views, or sketches with
dimensions. Your page also has to look different from the class example.

This one has a `references` folder next to its `SKILL.md`, so copy the whole
`product-page` folder, not just the one file. Start it with "Use the
product-page skill. Help me come up with a product idea and build its
website."

## github-pages

Puts a project folder on GitHub and live at a `github.io` address, one step
at a time, for someone who has never opened a terminal. It explains each
step before doing it, hands every log-in back to you, never asks for a
password and never deletes anything. Ends with the three commands you run
from then on. The GitHub app in the course site's dock walks through the
same steps by hand. Start it with "Use the github-pages skill. Put this
folder online."

## No paid plan?

Claude Code needs a paid Claude plan. Free options that read these skills:

- **Codex**, through ChatGPT Edu, which every Berkeley student can get free
  through CalNet. Run `codex` and sign in with your Berkeley account.
- **Any AI chat**, including Claude's free plan: paste the contents of a
  `SKILL.md` first, then ask it to build your screens as an HTML artifact.

The course site's Terminal has the full list: type `free`.

### Before you use Figma with it

Connecting Figma is optional. On Figma's free Starter plan the connection
allows 6 tool calls a month, so the skill does everything in the browser first
and only touches Figma at the end.
