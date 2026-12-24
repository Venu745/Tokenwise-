
import OpenAI from "openai";
import { z } from "zod";

// export const runtime = "nodejs";

const workloadSchema = z.object({
  provider: z.string(),
  model: z.string(),
  monthlyRequests: z.number().nullable(),
  inputTokensPerRequest: z.number().nullable(),
  outputTokensPerRequest: z.number().nullable(),
  taskType: z.string(),
  qualityRequirements: z.string(),
});

export async function POST(request: Request) {
  try {
    // Check API key before creating the OpenAI client
    const apiKey = process.env.OPENAI_API_KEY;

    if (!apiKey) {
      return Response.json(
        { error: "OpenAI API key is missing." },
        { status: 500 }
      );
    }

    const openai = new OpenAI({ apiKey });

    const body = await request.json();
    const description = body.description;

    if (
      typeof description !== "string" ||
      description.trim().length < 10 ||
      description.length > 5000
    ) {
      return Response.json(
        { error: "Enter a description between 10 and 5000 characters." },
        { status: 400 }
      );
    }

    const completion = await openai.chat.completions.create({
      model: "gpt-4o-mini",
      messages: [
        {
          role: "system",
          content: `
You are an AI workload information extraction assistant.

Extract:
- Provider
- Model
- Monthly requests
- Average input tokens per request
- Average output tokens per request
- Task type
- Quality requirements

Rules:
- Only extract information explicitly stated or clearly implied.
- Never calculate costs.
- Never invent or estimate missing numbers.
- Return null for missing numbers.
- Return an empty string for missing text.
- Do not assume GPT-4-class means GPT-4o.
- Return only structured JSON.
          `,
        },
        {
          role: "user",
          content: description,
        },
      ],
      response_format: {
        type: "json_schema",
        json_schema: {
          name: "workload",
          strict: true,
          schema: {
            type: "object",
            properties: {
              provider: { type: "string" },
              model: { type: "string" },
              monthlyRequests: { type: ["number", "null"] },
              inputTokensPerRequest: { type: ["number", "null"] },
              outputTokensPerRequest: { type: ["number", "null"] },
              taskType: { type: "string" },
              qualityRequirements: { type: "string" },
            },
            required: [
              "provider",
              "model",
              "monthlyRequests",
              "inputTokensPerRequest",
              "outputTokensPerRequest",
              "taskType",
              "qualityRequirements",
            ],
            additionalProperties: false,
          },
        },
      },
    });

    const content = completion.choices[0]?.message.content;

    if (!content) {
      return Response.json(
        { error: "Unable to extract workload information." },
        { status: 422 }
      );
    }

    const data = workloadSchema.parse(JSON.parse(content));

    return Response.json({ data });
  } catch (error: unknown) {
    console.error("Workload API error:", error);

    return Response.json(
      { error: "Something went wrong. Please try again." },
      { status: 500 }
    );
  }
}
