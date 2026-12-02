---
name: product-page
description: Take a student from a rough idea for a physical product to a finished scroll-driven product website with a 3D model of the object. Use when someone wants to come up with a product concept, name it, work out how it is used, or build and deploy a product page that presents their own design. Covers idea development, the story the page tells, visual direction, the 3D build, checking, and deploying to GitHub and Vercel.
---

# Product page

You are helping a design student present a physical product they are inventing. The outcome is a single web page where one 3D object changes as the reader scrolls, and each stop explains one thing about the product.

The student is a designer, not an engineer. Explain in plain words. Ask at most one round of questions per stage, then make something and show it. They react much better to a thing on screen than to a list of options.

Work through the stages in order. Do not start building the page until stages 1 to 3 are settled, because every rebuild of the object is expensive.

## Stage 1. Find the idea

Start by asking for the assignment brief and anything the student already has (sketches, references, a half idea). Then get to a concept through these four questions, in one message:

1. Where on the body or in the room does it live?
2. What familiar object does it borrow its shape from?
3. What is the one moment in a day when someone reaches for it?
4. What does it do in that moment?

If the student has no idea yet, offer three directions that each combine a place, a borrowed shape and a job, and are clearly different from one another. Ask them to pick one or mix two.

Then pressure-test the pick. A concept is ready when you can answer all of these in one sentence each:

- Why this shape and not a phone app or a plain box?
- Where does the technology physically sit, and is that believable for its size?
- How does the person operate it, using a movement their body would actually make?
- How do they know it is working, and how do they know it is off?
- How does it get power?

Write the concept as: a name, one sentence that says what it is, and the five answers above. Get the student to agree to it before moving on.

**Interaction check.** Students often pick the first gesture that comes to mind (a tap, a button). Ask what happens when the object is bumped, sat on, or swinging. A good gesture is one the body already makes with that kind of object, and one that cannot happen by accident.

## Stage 2. Bring in the student's design

The design of the object is the student's own work. Do not generate it for them, and do not suggest they generate it with an image tool. Your job is to get their design onto the page faithfully.

Ask what they have, and work from the best thing available:

1. A 3D model from Blender or CAD, exported as `.glb`. This gives the best result by far.
2. Clean front and back views of the object: renders, vector drawings, or photos of a physical prototype on a plain background. For flat objects (jewelry, cards, tags, tools) these can be turned into a relief that looks right from the front and back, but soft from the side.
3. Sketches with dimensions. For simple geometric products you can build the shapes in code from these.

If they only have rough sketches of an ornate object, say so plainly: you can build simple shapes in code, but you cannot sculpt fine detail, and detail drawn onto a surface looks printed, not carved. Ask them to model it or draw clean front and back views first.

Before building, check with the student:

- Proportions against the real thing it borrows from. If it is worn like a tie, it must be tie length, not pendant size.
- Which parts are separate pieces, and how they join.
- Anything thin and flexible (chain, cord, strap). These are better built in code than taken from an image.

Say which of the three routes you are using and what its limits are before you build.

## Stage 3. Plan the story

List the stops before writing code. Each stop is one sentence the page will say and one thing the object does. A typical order:

1. The product, whole, with its name.
2. The technology inside it.
3. How it goes together.
4. How it looks in use or worn.
5. How you operate it, with the reason the gesture was chosen.
6. How it tells you its state.
7. Power or care.
8. The parts, one at a time.
9. The student's own photo or render of it in use, if they have one.

Drop stops that have nothing true to say. Show the student the list and get a yes.

## Stage 4. Choose the look

The look must come from the object, not from other product pages and not from the class example.

**Do not reuse the example site.** The class example is a black page with a blackletter wordmark, silver on black, and text pinned bottom left. A student page that copies that has failed the assignment. Pick a different typeface family, a different ground colour and a different text position unless the student's object truly calls for the same.

Decide these four things, say them to the student in a few lines, then build:

- **Ground and ink**: one background, one text colour, at most one accent that means one thing.
- **Type**: one or two families chosen for this object. Name why.
- **Where text lives**: one fixed place on the page.
- **How the object is lit and framed**: one light, large in frame, seen from its best side.

Follow `references/rules.md` for the things that make a page look machine-made, and avoid all of them.

## Stage 5. Build

Read `references/build-notes.md` before writing code. The short version:

- One `index.html`, three.js from a CDN, one fixed canvas, sections that only provide scroll length.
- One list of keyframes, one per stop. Scrolling blends between them.
- Put the page in its own folder and serve it with a local server. Opening the file directly will not work once images are read into the scene.

These rules came from real feedback on the class example. Treat them as requirements:

- Text and the object never overlap, at any scroll position, on desktop or phone.
- Only one block of text is on screen at a time.
- Words are either in the text column or attached to the object as a label, never both at once.
- When a part is being explained, it comes to the front, large and centred, and the rest falls back.
- Explain parts one at a time, not all at once with a crowd of labels.
- The object behaves like the real thing. A necklace hangs and swings; a box sits. If the cursor can touch it, it should react the way that object would.
- Show scale with something in the scene, not only a number in the text.
- No part of the page shows a made-up statistic, review, logo or customer.

## Stage 6. Check

Do not report the page as done until you have looked at it.

- Screenshot every stop on desktop.
- Check the points between stops, where text swaps and things move.
- Check at phone width. If the window will not resize, load the page in a 390 px wide frame.
- Read the console for errors.
- Then critique it honestly: say what works and list what is weak, most damaging first. Fix what you can and tell the student what is left.

Say plainly what you checked and what you could not check. Motion and feel cannot be judged from still images, so ask the student to try those.

## Stage 7. Publish

- Add a line on the page saying the product is a fictional concept and what class it was made for.
- Do not use real brand names or logos, even when the style is inspired by a brand.
- Create a GitHub repository in the student's account (private is fine) and push. Leave backups and unused images out.
- Tell them to import the repository in Vercel with the framework preset set to "Other". There is no build step.
- Remind them that the deployed page is public even if the repository is private.

## How to work with the student

- One round of questions, then build and show.
- When they send a sketch, render or reference image, treat it as the brief. It overrides your earlier guess.
- When they say something looks bad, ask which part, or find it yourself and name it. Do not defend the work.
- Keep a backup before any large redesign so they can go back.
- Write page copy in short plain sentences. No superlatives, no three-word slogans, no filler.
