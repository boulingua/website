---
title: "Boulingua Lab"
description: "Use the R package and local Shiny app to practise German, English or French with optional local feedback."
---

Complete a course on your own computer, from the first dialogue to the last practice assessment. **Boulingua Lab** brings all 720 units into a local Shiny app. You can study offline after installation.

<div class="lab-links">
  <a href="https://github.com/boulingua/boulinguaLab#start-in-r">Package guide</a>
  <a href="https://github.com/boulingua/boulinguaLab">GitHub</a>
  <a href="https://github.com/boulingua/boulinguaLab/releases/download/v0.3.0/boulingua.sqlite">Download all courses · SQLite</a>
</div>

## Install the R package

Run these commands in R 4.1 or later. Installation needs internet access. The last line launches Shiny in your browser on this computer.

```r
install.packages("remotes")
remotes::install_github("boulingua/boulinguaLab@v0.3.0", upgrade = "never")
boulinguaLab::run_app()
```

Download the illustrated guide for offline use in [English](https://github.com/boulingua/boulinguaLab/releases/download/v0.3.0/getting-started.html), [Deutsch](https://github.com/boulingua/boulinguaLab/releases/download/v0.3.0/getting-started-de.html) or [français](https://github.com/boulingua/boulinguaLab/releases/download/v0.3.0/getting-started-fr.html).

## Work through a lesson in Shiny

Choose [English](https://boulingua.github.io/efl/), [French](https://boulingua.github.io/fle/) or [German](https://boulingua.github.io/daf/). Each language has 20 courses of 12 units each. The **DE · FR · EN** slider changes the controls independently of the course.

![The German A1 worksheet with English controls, an illustrated greeting, practice questions and editable fields.](../images/lab.png)

1. Read the dialogue and enlarge the drawing to discuss the scene.
2. Enter your answers under **Practise**. Submit them to compare with the answer guide. Write your own response under **Apply**.
3. Open **Study plan** to see completed work and the next review. Your drafts and last activity are saved locally.

The [individual SQLite files](https://github.com/boulingua/boulinguaLab/blob/main/docs/downloads.md) include the teaching texts and credited illustrations. PDF links open the original course websites. Personal answers stay in a separate progress file.

## Add a local model if your computer supports it

For corrections and a three-session practice plan, start [Ollama](https://ollama.com/download) locally, install `ollamar` in R and reopen the app. **Local models** checks CPU cores and available memory. You can opt into a GPU check. Select an installed Mistral model or confirm a compatible Ministral download. These downloads can take several gigabytes.

With a local multilingual **whisper.cpp** model, you can speak for up to 60 seconds. Read and correct the transcript before asking for feedback. The model reviews the text, including grammar and word choice. It cannot assess pronunciation. Always check its suggestions.

[Setup, hardware estimates and privacy](https://github.com/boulingua/boulinguaLab/blob/main/docs/local.md) · [Illustrations and licences](https://github.com/boulingua/illustrations)
