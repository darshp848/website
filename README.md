# website

Public copy of [darshpatel.xyz](https://darshpatel.xyz), served on GitHub Pages at
https://darshp848.github.io/website/.

The site is built and hosted from a private repo on Vercel. The
[mirror workflow](.github/workflows/mirror.yml) downloads the live site every
3 hours, saves it in `site/`, and publishes it to Pages. Don't edit `site/` by
hand; the next run overwrites it. To refresh right away, run the workflow from
the Actions tab.
