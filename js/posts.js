/* Blog posts, newest first. Each one links out to wherever it was published
   (Medium, Substack, …) and shows on blog.html as a thumbnail card.

   To add a post, copy an entry and fill in:
     title  — the post's headline
     url    — the full link to the published post
     date   — YYYY-MM-DD
     image  — cover image saved under assets/blog/ (the post's og:image works well)
     source — optional; the platform name is guessed from the url otherwise */
var POSTS = [
  {
    title: 'UN x Google Data Commons Hackathon: Key Takeaways & VeriMap Project Highlights',
    url: 'https://medium.com/berkeleyischool/un-x-google-data-commons-hackathon-key-takeaways-verimap-project-highlights-4770b220c23d',
    date: '2026-10-21',
    image: 'assets/blog/verimap-hackathon.jpg'
  },
  {
    title: 'New Research: Robust Predictive Models for Methane Reduction from Asparagopsis Feed Additives',
    url: 'https://www.linkedin.com/pulse/new-research-robust-predictive-models-methane-reduction-claire-goloja-40c0c/',
    date: '2026-02-05',
    image: 'assets/blog/methane-asparagopsis.png',
    source: 'LinkedIn'
  },
  {
    title: "Master's Project Develops Forecasting Tool to Optimize Data Center Water Usage",
    url: 'https://www.ischool.berkeley.edu/news/2025/masters-project-develops-forecasting-tool-optimize-data-center-water-usage',
    date: '2025-01-24',
    image: 'assets/hydroscale-wue-types.png',
    source: 'Berkeley School of Information'
  }
];
