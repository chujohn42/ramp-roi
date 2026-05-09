import Anthropic from "@anthropic-ai/sdk";

const stripBOM = (s) => (typeof s === "string" ? s.replace(/^﻿/, "") : s);

export default async function handler(req, res) {
  if (req.method !== "POST") {
    return res.status(405).json({ error: "Method not allowed" });
  }

  // Explicitly parse body in case Vercel passes it as a raw string
  let body = req.body;
  if (typeof body === "string") {
    try {
      body = JSON.parse(stripBOM(body));
    } catch {
      return res.status(400).json({ error: "Invalid JSON body" });
    }
  }

  const { answers } = body ?? {};
  if (!answers) {
    return res.status(400).json({ error: "Missing answers" });
  }

  // Strip BOM from API key in case it was stored with one (PowerShell pipe artifact)
  const apiKey = stripBOM(process.env.ANTHROPIC_API_KEY ?? "");
  const client = new Anthropic({ apiKey });

  const {
    employeeCount,
    monthlySpend,
    currentTools,
    reconciliationHours,
    receiptIssues,
    spendVisibility,
    bookCloseTime,
    painPoint,
  } = answers;

  const prompt = `You are a financial operations expert who specializes in corporate spend management and the Ramp platform. A company has filled out an ROI assessment form. Analyze their situation and generate a detailed, personalized ROI report.

Company Profile:
- Employee Count: ${employeeCount}
- Monthly T&E/Spend: $${monthlySpend}
- Current Tools: ${currentTools}
- Manual Reconciliation Hours/Month: ${reconciliationHours} hours
- Receipt/Expense Issues per Month: ${receiptIssues}
- Spend Visibility: ${spendVisibility}
- Monthly Book Close Time: ${bookCloseTime} days
- Biggest Pain Point: ${painPoint}

Generate a JSON response with this exact structure:
{
  "readinessScore": <number 1-10>,
  "readinessLabel": "<short label like 'High Impact Opportunity'>",
  "readinessSummary": "<2-3 sentence personalized summary of why this score>",
  "hoursSavedPerMonth": <number>,
  "hoursSavedBreakdown": "<brief explanation of where these hours come from>",
  "annualDollarSavings": <number>,
  "dollarSavingsBreakdown": "<brief explanation of the savings sources>",
  "topFeatures": [
    {
      "name": "<Ramp feature name>",
      "icon": "<one of: card, receipt, analytics, autopilot, bill, travel, reimbursement, approval>",
      "benefit": "<personalized 2-sentence explanation of how this feature specifically helps their situation>"
    },
    {
      "name": "<feature 2>",
      "icon": "<icon>",
      "benefit": "<benefit>"
    },
    {
      "name": "<feature 3>",
      "icon": "<icon>",
      "benefit": "<benefit>"
    }
  ],
  "actionPlan": [
    {
      "week": 1,
      "title": "<action title>",
      "description": "<specific action tailored to their situation>"
    },
    {
      "week": 2,
      "title": "<action title>",
      "description": "<specific action>"
    },
    {
      "week": 3,
      "title": "<action title>",
      "description": "<specific action>"
    },
    {
      "week": 4,
      "title": "<action title>",
      "description": "<specific action>"
    }
  ],
  "closingInsight": "<1-2 sentences of personalized closing insight that creates urgency or excitement>"
}

Be specific to their company size, spend level, and pain points. Make numbers realistic and compelling. Return only valid JSON, no markdown.`;

  try {
    const message = await client.messages.create({
      model: "claude-sonnet-4-5",
      max_tokens: 1500,
      system:
        "You are a financial operations expert. Always respond with valid JSON only, no markdown code blocks or extra text.",
      messages: [{ role: "user", content: prompt }],
    });

    const raw = message.content[0].text.trim();
    const clean = raw.replace(/```json|```/g, '').trim();
    const data = JSON.parse(clean);
    return res.status(200).json(data);
  } catch (err) {
    console.error("API error:", err);
    return res.status(500).json({ error: "Failed to generate analysis" });
  }
}
