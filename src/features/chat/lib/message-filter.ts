export type MessageFilterResult = {
  allowed: boolean;
  reason?: "CONTACT_INFO";
  matchedPattern?: string;
};

const contactPatterns: Array<{ label: string; pattern: RegExp }> = [
  {
    label: "phone",
    pattern:
      /(?:\+225[\s.-]*)?(?:0?\d[\s.-]*){8,12}\d/g,
  },
  {
    label: "email",
    pattern: /[a-z0-9._%+-]+@[a-z0-9.-]+\.[a-z]{2,}/gi,
  },
  {
    label: "whatsapp",
    pattern: /\b(?:whatsapp|wa\.me)\b/gi,
  },
  {
    label: "url",
    pattern: /\b(?:https?:\/\/|www\.)\S+/gi,
  },
  {
    label: "contact phrase",
    pattern: /\b(?:appelle-moi|mon numéro|écris-moi sur whatsapp)\b/gi,
  },
];

export function filterChatMessage(content: string): MessageFilterResult {
  const normalizedContent = content.trim();

  if (!normalizedContent) {
    return {
      allowed: false,
    };
  }

  const matchedPattern = contactPatterns.find(({ pattern }) => {
    pattern.lastIndex = 0;
    return pattern.test(normalizedContent);
  });

  if (matchedPattern) {
    return {
      allowed: false,
      reason: "CONTACT_INFO",
      matchedPattern: matchedPattern.label,
    };
  }

  return {
    allowed: true,
  };
}
