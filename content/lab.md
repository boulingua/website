---
title: "Boulingua Lab"
description: "Use the R package and local Shiny app to practise German, English or French with optional local feedback."
---

**Boulingua Lab** provides all 720 units in a Shiny app that runs on your computer. Once installed, the app supports offline study from the first dialogue to the final practice assessment.

<div class="lab-links">
  <a href="https://github.com/boulingua/boulinguaLab#start-in-r">Package guide</a>
  <a href="https://github.com/boulingua/boulinguaLab">GitHub</a>
  <a href="https://github.com/boulingua/boulinguaLab/releases/download/v0.3.0/boulingua.sqlite">Download all courses · SQLite</a>
</div>

## Install the R package

Installation requires internet access and R 4.1 or later. Run the following commands in R. The final command opens the local Shiny app in your browser.

```r
install.packages("remotes")
remotes::install_github("boulingua/boulinguaLab@v0.3.0", upgrade = "never")
boulinguaLab::run_app()
```

Download the illustrated guide for offline use in [English](https://github.com/boulingua/boulinguaLab/releases/download/v0.3.0/getting-started.html), [Deutsch](https://github.com/boulingua/boulinguaLab/releases/download/v0.3.0/getting-started-de.html) or [français](https://github.com/boulingua/boulinguaLab/releases/download/v0.3.0/getting-started-fr.html).

## Work through a lesson in Shiny

Select [English](https://boulingua.github.io/efl/), [French](https://boulingua.github.io/fle/) or [German](https://boulingua.github.io/daf/). For each language, 20 courses are available with 12 units per course. Use the **DE · FR · EN** slider to change the language of the controls without changing the course.

![The German A1 worksheet with English controls, an illustrated greeting, practice questions and editable fields.](../images/lab.png)

1. Read the dialogue and enlarge the drawing to discuss the scene.
2. Enter your answers under **Practise**. Submit them to compare with the answer guide. Write your own response under **Apply**.
3. Open **Study plan** to see completed work and the next review. Your drafts and last activity are saved locally.

The [individual SQLite files](https://github.com/boulingua/boulinguaLab/blob/main/docs/downloads.md) contain the teaching texts and credited illustrations. The PDF links lead to the original course websites. Your answers are stored separately in a progress file.

## Add a local model if your computer supports it

For corrections and a three-session practice plan, start [Ollama](https://ollama.com/download) locally, install `ollamar` in R and reopen the app. **Local models** checks CPU cores and available memory. You can opt into a GPU check. Select an installed Mistral model or confirm a compatible Ministral download. These downloads can take several gigabytes.

A local multilingual **whisper.cpp** model transcribes up to 60 seconds of speech. Check the transcript and correct any errors before requesting feedback. The assessment covers the written text, including grammar and word choice. Pronunciation cannot be assessed from the transcript. Always check the suggestions.

[Setup, hardware estimates and privacy](https://github.com/boulingua/boulinguaLab/blob/main/docs/local.md) · [Illustrations and licences](https://github.com/boulingua/illustrations)
