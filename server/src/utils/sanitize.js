/**
 * Recursively strips executable HTML/script tags and inline JS handlers from
 * structured CMS objects so arbitrary HTML/JS is never stored or executed.
 */
const DANGEROUS_PATTERNS = [
  /<\s*script[^>]*>[\s\S]*?<\s*\/\s*script\s*>/gi,
  /<\s*iframe[^>]*>[\s\S]*?<\s*\/\s*iframe\s*>/gi,
  /<\s*object[^>]*>[\s\S]*?<\s*\/\s*object\s*>/gi,
  /<\s*embed[^>]*>/gi,
  /on\w+\s*=\s*(['"]).*?\1/gi,
  /javascript\s*:/gi,
];

export const sanitizeText = (value) => {
  if (typeof value !== 'string') return value;
  let cleaned = value;
  for (const pattern of DANGEROUS_PATTERNS) {
    cleaned = cleaned.replace(pattern, '');
  }
  // Strip any remaining raw HTML tags while preserving normal punctuation
  cleaned = cleaned.replace(/<\/?[a-z][^>]*>/gi, '');
  return cleaned;
};

export const sanitizeStructuredContent = (input) => {
  if (input === null || input === undefined) return input;
  if (typeof input === 'string') return sanitizeText(input);
  if (Array.isArray(input)) return input.map((item) => sanitizeStructuredContent(item));
  if (typeof input === 'object') {
    const out = {};
    for (const [k, v] of Object.entries(input)) {
      if (k === '__proto__' || k === 'constructor' || k === 'prototype') continue;
      out[k] = sanitizeStructuredContent(v);
    }
    return out;
  }
  return input;
};
