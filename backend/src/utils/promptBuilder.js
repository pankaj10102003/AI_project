export const buildWebsitePrompt = (userPrompt) => {
  return `
You are an expert web developer.

TASK:
Generate a simple responsive website.

REQUIREMENTS:
- Use only HTML and CSS
- No JavaScript
- Clean structure
- Professional design

USER IDEA:
${userPrompt}

OUTPUT FORMAT (STRICT JSON ONLY):
{
  "pages": [
    {
      "name": "Home",
      "html": "<html here>",
      "css": "<css here>"
    }
  ]
}

IMPORTANT:
- Respond ONLY with valid JSON
- Do NOT add explanation text
`;
};
