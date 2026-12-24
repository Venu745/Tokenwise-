// import OpenAI from "openai";
// import { z } from "zod";

// const openai = new OpenAI({
//   apiKey: process.env.OPENAI_API_KEY,
// });

// const WorkloadSchema = z.object({
//   provider: z.string(),
//   model: z.string(),
//   monthlyRequests: z.number().nullable(),
//   inputTokensPerRequest: z.number().nullable(),
//   outputTokensPerRequest: z.number().nullable(),
//   taskType: z.string(),
//   qualityRequirements: z.string(),
// });

// export async function POST(req: Request) {
//   try {
//     const { description } = await req.json();

//     if (
//       typeof description !== "string" ||
//       description.trim().length < 10 ||
//       description.length > 5000
//     ) {
//       return Response.json(
//         { error: "Please enter a workload description (10–5000 characters)." },
//         { status: 400 }
//       );
//     }

//     const response = await openai.chat.completions.create({
//       model: "gpt-4o-mini",
//       messages: [
//         {
//           role: "system",
//           content: `
// You are a workload information extraction assistant.

// Extract only information explicitly stated or clearly implied
// by the user's workload description.

// Extract:
// - Provider and model
// - Monthly requests
// - Average input tokens per request
// - Average output tokens per request
// - Task type
// - Quality requirements

// Rules:
// 1. Never calculate costs or pricing.
// 2. Never invent missing token counts.
// 3. If information is missing, return null for numbers
//    and an empty string for text.
// 4. Do not estimate missing values.
// 5. Return only the requested structured data.
//           `,
//         },
//         {
//           role: "user",
//           content: description,
//         },
//       ],
//       response_format: {
//         type: "json_schema",
//         json_schema: {
//           name: "workload_extraction",
//           strict: true,
//           schema: {
//             type: "object",
//             properties: {
//               provider: { type: "string" },
//               model: { type: "string" },
//               monthlyRequests: {
//                 type: ["number", "null"],
//               },
//               inputTokensPerRequest: {
//                 type: ["number", "null"],
//               },
//               outputTokensPerRequest: {
//                 type: ["number", "null"],
//               },
//               taskType: { type: "string" },
//               qualityRequirements: { type: "string" },
//             },
//             required: [
//               "provider",
//               "model",
//               "monthlyRequests",
//               "inputTokensPerRequest",
//               "outputTokensPerRequest",
//               "taskType",
//               "qualityRequirements",
//             ],
//             additionalProperties: false,
//           },
//         },
//       },
//     });

//     const content = response.choices[0]?.message.content;

//     if (!content) {
//       return Response.json(
//         { error: "AI could not extract the workload." },
//         { status: 422 }
//       );
//     }

//     const extracted = WorkloadSchema.parse(
//       JSON.parse(content)
//     );

//     return Response.json({ data: extracted });
//   } catch (error) {
//     console.error("Workload extraction error:", error);

//     return Response.json(
//       { error: "Something went wrong while analyzing your workload." },
//       { status: 500 }
//     );
//   }
// }


import OpenAI from "openai";
import { z } from "zod";

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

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
    if (!process.env.OPENAI_API_KEY) {
      return Response.json(
        { error: "OpenAI API key is missing." },
        { status: 500 }
      );
    }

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

    const completion =
      await openai.chat.completions.create({
        model: "gpt-4o-mini",

        messages: [
          {
            role: "system",
            content: `
You are an AI workload information extraction assistant.

Extract these fields from the user's description:

1. Provider
2. Model
3. Monthly requests
4. Average input tokens per request
5. Average output tokens per request
6. Task type
7. Quality requirements

IMPORTANT RULES:

- Only extract information.
- Never calculate costs.
- Never invent token counts.
- Never estimate missing information.
- If the provider or model is unclear, return an empty string.
- If a number is missing, return null.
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
                monthlyRequests: {
                  type: ["number", "null"],
                },
                inputTokensPerRequest: {
                  type: ["number", "null"],
                },
                outputTokensPerRequest: {
                  type: ["number", "null"],
                },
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
  } catch (error) {
    console.error("Workload API error:", error);

    return Response.json(
      { error: "Something went wrong. Please try again." },
      { status: 500 }
    );
  }
}