# Boulingua website

The suite's public introduction, language map and navigation hub, authored by
S. Le Boulanger. It connects the three original collections, fifteen open practice
editions, resource catalogue and reading products. See the organisation's
[architecture](https://github.com/boulingua/.github/blob/main/docs/suite-architecture.md)
and this repository's [refinement record](REFINEMENT.md) for current scope.

The [public website](https://boulingua.github.io/website/) links to 60 original courses with 720 units and 300 practice courses with 3,600 units.
[Lab](https://boulingua.github.io/website/lab/) explains the R package, the local
Shiny app and optional on-device feedback. [Worksheet colours](data/worksheets.yaml)
are shared by the course cards, links and world map. The header offers light and
dark modes. A manual choice takes precedence over the system setting.

## Build and preview

Use Hugo extended 0.159.2, Go 1.26.1, Python 3.12 and Node 22.
Place `kit`, `curriculum`, `.github` and `website` checkouts beside one
another. Use the revisions from [release-pins.json](release-pins.json).
Run these commands from this repository.

```sh
python3.12 -m venv .venv
. .venv/bin/activate
pip install -r ../kit/requirements.txt
npm ci --prefix ../kit
npm exec --prefix ../kit -- playwright install chromium
go work init ../kit
export HUGO_MODULE_WORKSPACE="$PWD/go.work"
python ../kit/bin/kit build .
python ../kit/bin/kit check . --ci --owner-root curriculum=../curriculum --owner-root .github=../.github
mkdir -p build/preview
ln -s "$PWD/public" build/preview/website
python -m http.server 1317 --bind 127.0.0.1 --directory build/preview
```

Open <http://127.0.0.1:1317/website/>. The workspace and preview link are first-use
commands; reuse an existing matching workspace/link on subsequent runs.

Code is MIT; original content is CC BY-SA 4.0. Third-party assets retain their
documented licences. Release/deployment requires compatible published pins and
observed hosted checks; a local build alone is not a production deployment.

The partner activity on the platforms page reads a live course index and one lesson on request. The unit link, reading passage, second question and suggested answer come from the same edition. It stores no answers or recordings. Check both the language and reading direction when testing new courses. If a course layout changes, check the text selectors in layouts/_shortcodes/partner.html.

## Lesson finder

The [lesson finder](https://boulingua.github.io/website/#course-finder) opens the lesson or the corresponding practice test. Switching the language or level keeps the lesson number. The displayed title follows the selected explanation language. Each collection has one local index, loaded on demand, with an independent cache version. No learner information is stored.

To update titles or paths, place the course checkouts beside this repository, install PyYAML and run `python3 scripts/course_index.py`. Use `--repos PATH` for another parent directory. Review the changes in `assets/courses/` and run `python3 scripts/course_index.py --check`. The script expects twelve complete lesson and test pairs for each listed course. Check generated links against the published URL inventory before changing course slugs.
