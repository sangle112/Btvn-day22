const matches = [
  { teamA: "A", teamB: "B", scoreA: 2, scoreB: 1 },
  { teamA: "C", teamB: "D", scoreA: 1, scoreB: 3 },
  { teamA: "A", teamB: "C", scoreA: 2, scoreB: 2 },
  { teamA: "B", teamB: "D", scoreA: 0, scoreB: 1 },
  { teamA: "A", teamB: "D", scoreA: 3, scoreB: 1 },
];
// 1. Tính số trận thắng, hòa, thua của mỗi đội
function calcMatchResults(matches) {
  const result = {};

  function ensureTeam(team) {
    if (!result[team]) {
      result[team] = { win: 0, draw: 0, lose: 0, goals: 0 };
    }
  }

  matches.forEach((match) => {
    const { teamA, teamB, scoreA, scoreB } = match;
    ensureTeam(teamA);
    ensureTeam(teamB);

    result[teamA].goals += scoreA;
    result[teamB].goals += scoreB;

    if (scoreA > scoreB) {
      result[teamA].win++;
      result[teamB].lose++;
    } else if (scoreA < scoreB) {
      result[teamB].win++;
      result[teamA].lose++;
    } else {
      result[teamA].draw++;
      result[teamB].draw++;
    }
  });

  return result;
}

const teamStats = calcMatchResults(matches);
console.log(teamStats);
// 2 . Xếp hạng các đội bóng theo số điểm
function rankTeams(teamStats) {
  const ranking = Object.entries(teamStats).map(([team, stats]) => {
    const points = stats.win * 3 + stats.draw * 1;
    return { team, ...stats, points };
  });

  return ranking.sort((a, b) => b.points - a.points);
}

const ranking = rankTeams(teamStats);
console.log(ranking);
//  3. Tìm đội có số bàn thắng nhiều nhất
function teamMostGoals(teamStats) {
  return Object.entries(teamStats).reduce((max, current) => {
    return current[1].goals > max[1].goals ? current : max;
  });
}

const topScoringTeam = teamMostGoals(teamStats);
console.log(topScoringTeam);
