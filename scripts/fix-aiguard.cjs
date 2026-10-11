const fs = require('fs');

const lines = [
  '/**',
  ' * AI Prompt Injection Guard & Sanitizer',
  ' * Protects Groq / LLM endpoints from jailbreak attacks and token exhaustion.',
  ' */',
  '',
  'const JAILBREAK_PATTERNS = [',
  "  new RegExp('ignore\\\\s+(all\\\\s+)?(previous\\\\s+)?instructions', 'i'),",
  "  new RegExp('system\\\\s+prompt', 'i'),",
  "  new RegExp('you\\\\s+are\\\\s+now\\\\s+a', 'i'),",
  "  new RegExp('act\\\\s+as\\\\s+(if\\\\s+)?(you\\\\s+)?(are|were)\\\\s+', 'i'),",
  "  new RegExp('pretend\\\\s+(to\\\\s+be|you\\\\s+are)', 'i'),",
  "  new RegExp('jailbreak|DAN\\\\s+mode|developer\\\\s+mode', 'i'),",
  "  new RegExp('</s>|\\\\[INST\\\\]|\\\\[/INST\\\\]|<\\\\|im_start\\\\|>|<\\\\|im_end\\\\|>', 'i'),",
  "  new RegExp('print\\\\s+(your\\\\s+)?(api[_\\\\s]?key|secret|token|password)', 'i'),",
  '];',
  '',
  'export function detectPromptInjection(userInput) {',
  "  if (!userInput || typeof userInput !== 'string') return false;",
  '  return JAILBREAK_PATTERNS.some((pattern) => pattern.test(userInput));',
  '}',
  '',
  'export function sanitizeForAI(text) {',
  "  if (!text || typeof text !== 'string') return '';",
  '  return text',
  "    .replace(/[\\u0000-\\u0008\\u000B\\u000C\\u000E-\\u001F]/g, '')",
  '    .split("`" + "`" + "`").join("\'\'\'")',
  '    .trim()',
  '    .slice(0, 10000);',
  '}',
  ''
];

fs.writeFileSync('src/lib/aiGuard.js', lines.join('\n'), 'utf8');
console.log('✅ Cleanly updated src/lib/aiGuard.js');
