
import { Resend } from "resend";
import { createClient } from "@/lib/supabase/server";

const resend = new Resend(process.env.RESEND_API_KEY);

export async function POST(request: Request) {
  try {
    const supabase = await createClient();

    const {
      data: { user },
    } = await supabase.auth.getUser();

    if (!user) {
      return Response.json(
        { error: "Unauthorized" },
        { status: 401 }
      );
    }

    const { reportId } = await request.json();

    if (
      typeof reportId !== "string" ||
      !/^[0-9a-f-]{36}$/i.test(reportId)
    ) {
      return Response.json(
        { error: "Invalid report ID" },
        { status: 400 }
      );
    }

    const { data: report, error } = await supabase
      .from("reports")
      .select("id, results")
      .eq("id", reportId)
      .eq("user_id", user.id)
      .single();

    if (error || !report) {
      return Response.json(
        { error: "Report not found" },
        { status: 404 }
      );
    }

    const resultText = JSON.stringify(report.results, null, 2);

    await resend.emails.send({
      from: "AI Optimizer <reports@your-verified-domain.com>",
      to: user.email!,
      subject: "Your AI Workload Cost Report",
      text: `Your AI workload report is ready.\n\n${resultText}`,
    });

    return Response.json({ success: true });
  } catch (error) {
    console.error("Email error:", error);

    return Response.json(
      { error: "Unable to send report" },
      { status: 500 }
    );
  }
}
