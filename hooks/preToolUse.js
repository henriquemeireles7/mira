// DCG-style destructive command guard
// Blocks dangerous commands before execution

const DESTRUCTIVE_PATTERNS = [
  /rm\s+-rf\s+[\/~]/,
  /git\s+push\s+--force/,
  /git\s+reset\s+--hard/,
  /DROP\s+TABLE/i,
  /DROP\s+DATABASE/i,
  /DELETE\s+FROM\s+\w+\s*;/i,
  /truncate\s+/i,
  /format\s+/i,
];

export default function preToolUse({ tool, input }) {
  if (tool === 'Bash' && input?.command) {
    for (const pattern of DESTRUCTIVE_PATTERNS) {
      if (pattern.test(input.command)) {
        return {
          decision: 'block',
          reason: `Blocked destructive command matching: ${pattern}`,
        };
      }
    }
  }
  return { decision: 'allow' };
}
