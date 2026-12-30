// The charts on the laptop at the top of the page. Change the words and numbers here and save.
// type: bar (up to 7 columns), side (sideways bars, for long names), line (years or quarters), ring (up to 6 parts of a whole),
// dots (the first number out of the second). Every GitHub number was counted on 30 December 2026.
// Rows of data: tweets in the strike project, reader ratings in the book recommender, blocks (Stellar calls them ledgers) stored by BlocRA,
// articles kept for the fake news classifier, and lab results (synthetic) in the AMR pipeline. The AML pipeline's 5,078,345 payments are
// left out because they would flatten every other bar.
// Laundering alerts: of the AML model's 100 highest alerts, on days it had never seen, 99 were laundering (top_alerts.csv in its repo). The data is synthetic.
// Fake news model: percent right on the same 13,569 articles. First version 66.3 (69.5 on its own, older test set), current model on the
// first 25 words only 87.2, and current model on full articles 92.8.
// Projects by tool: the 20 projects on this site. TS is TypeScript, BI is Power BI and Tableau. Some use two tools.
// Main language: what GitHub names as the biggest language in each of 70 public projects that are not forks. Notebook means Jupyter.
// Projects started and Forks a year: repos on github.com/Ndifreke000 by the year each was made. Started counts the 75 public ones that are not forks.
// GitHub activity: contributions a year as shown on the public profile.
// Merged code and Merged into: pull requests accepted into projects that are not mine. Merged into covers all years.
// Most commits: my own commits in my public projects. C, Python and DevOps are the ALX course repos.
const LAPTOP = {
  charts: [
    { title: 'Rows of data', type: 'bar', data: [['Tweets', 10000], ['Ratings', 12425], ['Blocks', 38760], ['News', 68146], ['Labs', 94454]] },
    { title: 'Laundering alerts', type: 'dots', data: [['of 100 right, synthetic data', 99], ['checked', 100]] },
    { title: 'Projects by tool', type: 'bar', data: [['R', 1], ['BI', 2], ['Excel', 2], ['Rust', 3], ['TS', 5], ['SQL', 5], ['Python', 7]] },
    { title: 'Fake news model, %', type: 'side', data: [['Now', 93], ['25 words only', 87], ['First version', 66]] },
    { title: 'Main language', type: 'ring', data: [['TypeScript', 17], ['Notebook', 16], ['Python', 13], ['JavaScript', 7], ['C', 4], ['Other', 13]] },
    { title: 'GitHub activity', type: 'line', data: [['2022', 700], ['2023', 88], ['2024', 129], ['2025', 524], ['2026', 7561]] },
    { title: 'Merged into', type: 'side', data: [['MyFans', 15], ['Agora', 14], ['Boxmeout', 12], ['Health Chain', 11], ['PrediFi', 10]] },
    { title: 'Merged code, 2026', type: 'line', data: [['Q1', 121], ['Q2', 48], ['Q3', 43], ['Q4', 38]] },
    { title: 'Most commits', type: 'side', data: [['Stellar Insights', 1623], ['C course', 284], ['Python course', 167], ['DevOps course', 138], ['Portfolio work', 49]] },
    { title: 'Projects started', type: 'line', data: [['2022', 9], ['2023', 16], ['2024', 12], ['2025', 26], ['2026', 12]] },
    { title: 'Forks a year', type: 'bar', data: [['2022', 7], ['2023', 4], ['2024', 32], ['2025', 18], ['2026', 85]] }
  ]
};
