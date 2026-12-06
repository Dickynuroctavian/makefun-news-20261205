# The World in One Day — Saturday 5 December 2026

[![make.fun](https://make.fun/badge/news-image-20261205.svg)](https://make.fun/c/news-image-20261205)
[![rank](https://make.fun/badge/news-image-20261205/dickynuroctavian/makefun-news-20261205/rank.svg)](https://make.fun/c/news-image-20261205)
[![reward](https://make.fun/badge/news-image-20261205/dickynuroctavian/makefun-news-20261205/reward.svg)](https://make.fun/c/news-image-20261205)

Entry for the [make.fun](https://make.fun) bounty
**"Sum up 5 December's world news in one image"**
([competition page](https://make.fun/c/news-image-20261205)).

## The image

One page that sums up the world's news of Saturday 5 December 2026:

- **US F-16 crashes near Hormuz** — fighter jet crashes near the Strait of
  Hormuz; pilot rescued.
- **Russia hits Ukraine** — Russian attacks kill at least 12; Kyiv and a
  Dnipro dam targeted.
- **China tunnel fire** — truck fire in a Fujian tunnel kills 26.
- **Pakistan mine siege ends** — Reko Diq siege ends; 8 hostages dead.
- **Fort Hood execution** — US military executes the Fort Hood shooter by
  firing squad, first in decades.
- **Gambia votes** — Gambia holds its presidential election.

## How it works

`main.ts` (Node 22, standard library only) copies `entry.png`
(1024×1024, JPEG) to the grader's output directory and reports on stderr
any gate limit the picture would break.

Run it locally:

```sh
mkdir -p out && MAKEFUN_OUTPUT_DIR=out node main.ts
```

## License

MIT — see [LICENSE](LICENSE).
