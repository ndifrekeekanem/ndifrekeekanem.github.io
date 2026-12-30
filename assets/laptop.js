// The charts on the laptop at the top of the page. Change the words and numbers here and save. Every chart needs four bars.
// Rows of data: tweets in the strike project, reader ratings in the book recommender, blocks (Stellar calls them ledgers)
// stored by BlocRA on 30 December 2026, and articles kept for the fake news classifier.
// Right in top alerts: how many of the AML model's first 10, 50, 100 and 200 alerts were laundering, on days it had never seen (top_alerts.csv in its repo).
// Merged code changes: pull requests merged in 2026 into projects that are not mine, by quarter, counted on 30 December 2026.
// Projects by tool: the projects on this site. TS is TypeScript. Some use two tools.
// Projects a year: public projects on github.com/Ndifreke000 with a commit that year, counted on 29 December 2026.
const LAPTOP = {
  charts: [
    { title: 'Rows of data', bars: [['Tweets', 10000], ['Ratings', 12425], ['Blocks', 38760], ['News', 68146]] },
    { title: 'Right in top alerts', bars: [['10', 10], ['50', 49], ['100', 99], ['200', 194]] },
    { title: 'Merged code, 2026', bars: [['Q1', 121], ['Q2', 48], ['Q3', 43], ['Q4', 38]] },
    { title: 'Projects by tool', bars: [['Rust', 3], ['SQL', 5], ['TS', 5], ['Python', 8]] },
    { title: 'Projects a year', bars: [['2023', 18], ['2024', 26], ['2025', 50], ['2026', 125]] }
  ]
};
