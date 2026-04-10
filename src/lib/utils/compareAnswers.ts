import { normalizeText } from './normalizeText'

function levenshtein(a: string, b: string) {
  if (a === b) {
    return 0
  }
  const dp = Array.from({ length: a.length + 1 }, () => new Array<number>(b.length + 1).fill(0))

  for (let i = 0; i <= a.length; i += 1) {
    dp[i][0] = i
  }
  for (let j = 0; j <= b.length; j += 1) {
    dp[0][j] = j
  }

  for (let i = 1; i <= a.length; i += 1) {
    for (let j = 1; j <= b.length; j += 1) {
      const cost = a[i - 1] === b[j - 1] ? 0 : 1
      dp[i][j] = Math.min(dp[i - 1][j] + 1, dp[i][j - 1] + 1, dp[i - 1][j - 1] + cost)
    }
  }

  return dp[a.length][b.length]
}

export function compareAnswers(input: string, expected: string, allowMinorTypos = true) {
  const normalizedInput = normalizeText(input)
  const normalizedExpected = normalizeText(expected)

  if (normalizedInput === normalizedExpected) {
    return true
  }

  if (!allowMinorTypos) {
    return false
  }

  const maxDistance = normalizedExpected.length > 7 ? 2 : 1
  return levenshtein(normalizedInput, normalizedExpected) <= maxDistance
}
