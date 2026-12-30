// The charts on the laptop at the top of the page. Change the words and numbers here and save. A chart can have three to seven bars.
// Rows of data: tweets in the strike project, reader ratings in the book recommender, blocks (Stellar calls them ledgers) stored by
// BlocRA on 30 December 2026, articles kept for the fake news classifier, and lab results (synthetic) in the AMR pipeline.
// The AML pipeline's 5,078,345 payments are left out because they would flatten every other bar.
// Right in top alerts: how many of the AML model's first 10, 50, 100 and so on were laundering, on days it had never seen (top_alerts.csv in its repo).
// Fake news model: percent right on the same 13,569 articles. First version 66.3 (69.5 on its own, older test set), current model
// on the first 25 words only 87.2, and current model on full articles 92.8.
// Merged code changes: pull requests merged in 2026 into projects that are not mine, by quarter, counted on 30 December 2026.
// Projects by tool: the 20 projects on this site. TS is TypeScript, BI is Power BI and Tableau. Some use two tools.
// Projects started: the 75 public projects on github.com/Ndifreke000 that are not forks, by the year each was made,
// counted on 30 December 2026. The profile page and the old site address are left out.
const LAPTOP = {
  charts: [
    { title: 'Rows of data', bars: [['Tweets', 10000], ['Ratings', 12425], ['Blocks', 38760], ['News', 68146], ['Labs', 94454]] },
    { title: 'Projects by tool', bars: [['R', 1], ['BI', 2], ['Excel', 2], ['Rust', 3], ['TS', 5], ['SQL', 5], ['Python', 7]] },
    { title: 'Right in top alerts', bars: [['10', 10], ['50', 49], ['100', 99], ['200', 194], ['500', 366], ['1,000', 464]] },
    { title: 'Fake news model, %', bars: [['First', 66], ['25 words', 87], ['Now', 93]] },
    { title: 'Merged code, 2026', bars: [['Q1', 121], ['Q2', 48], ['Q3', 43], ['Q4', 38]] },
    { title: 'Projects started', bars: [['2022', 9], ['2023', 16], ['2024', 12], ['2025', 26], ['2026', 12]] }
  ]
};
