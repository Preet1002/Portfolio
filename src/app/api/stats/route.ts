import { NextResponse } from "next/server";

export async function GET() {
  try {
    // 1. Fetch GitHub Stats
    const githubResponse = await fetch("https://api.github.com/users/preetsagar", {
      headers: {
        "User-Agent": "NextJS-Portfolio-App",
      },
      next: { revalidate: 3600 }, // Cache for 1 hour
    });
    
    let githubStats = {
      repos: 14,
      followers: 5,
    };
    
    if (githubResponse.ok) {
      const data = await githubResponse.json();
      githubStats = {
        repos: data.public_repos ?? 14,
        followers: data.followers ?? 5,
      };
    }

    // 2. Fetch LeetCode Stats via GraphQL POST
    const leetcodeQuery = {
      query: `
        query userProblemsSolved($username: String!) {
          allQuestionsCount {
            difficulty
            count
          }
          matchedUser(username: $username) {
            submitStatsGlobal {
              acSubmissionNum {
                difficulty
                count
              }
            }
          }
        }
      `,
      variables: { username: "Preet1002" },
    };

    const leetcodeResponse = await fetch("https://leetcode.com/graphql", {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        "User-Agent": "NextJS-Portfolio-App",
      },
      body: JSON.stringify(leetcodeQuery),
      next: { revalidate: 3600 }, // Cache for 1 hour
    });

    let leetcodeStats = {
      solved: 313,
      easy: 109,
      easyTotal: 946,
      medium: 168,
      mediumTotal: 2061,
      hard: 36,
      hardTotal: 937,
    };

    interface DifficultyCount {
      difficulty: string;
      count: number;
    }

    if (leetcodeResponse.ok) {
      const result = await leetcodeResponse.json();
      const matchedUser = result.data?.matchedUser;
      const allQuestionsCount = result.data?.allQuestionsCount;

      if (matchedUser && allQuestionsCount) {
        const acSubmissionNum: DifficultyCount[] = matchedUser.submitStatsGlobal.acSubmissionNum;
        const allQuestionsList: DifficultyCount[] = allQuestionsCount;
        
        const solved = acSubmissionNum.find((x: DifficultyCount) => x.difficulty === "All")?.count ?? 313;
        const easy = acSubmissionNum.find((x: DifficultyCount) => x.difficulty === "Easy")?.count ?? 109;
        const medium = acSubmissionNum.find((x: DifficultyCount) => x.difficulty === "Medium")?.count ?? 168;
        const hard = acSubmissionNum.find((x: DifficultyCount) => x.difficulty === "Hard")?.count ?? 36;

        const easyTotal = allQuestionsList.find((x: DifficultyCount) => x.difficulty === "Easy")?.count ?? 946;
        const mediumTotal = allQuestionsList.find((x: DifficultyCount) => x.difficulty === "Medium")?.count ?? 2061;
        const hardTotal = allQuestionsList.find((x: DifficultyCount) => x.difficulty === "Hard")?.count ?? 937;

        leetcodeStats = {
          solved,
          easy,
          easyTotal,
          medium,
          mediumTotal,
          hard,
          hardTotal,
        };
      }
    }

    return NextResponse.json({
      github: githubStats,
      leetcode: leetcodeStats,
    });
  } catch (error) {
    console.error("Failed to fetch stats server-side:", error);
    // Fallback data
    return NextResponse.json({
      github: { repos: 14, followers: 5 },
      leetcode: {
        solved: 313,
        easy: 109,
        easyTotal: 946,
        medium: 168,
        mediumTotal: 2061,
        hard: 36,
        hardTotal: 937,
      },
    });
  }
}
