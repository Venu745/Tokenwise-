
import { NextRequest, NextResponse } from "next/server";
import { randomBytes } from "crypto";
import { Resend } from "resend";

import { connectDB } from "@/lib/db";
import Report from "@/models/Report";
import type { PublicReport } from "@/types/report";

const resend = new Resend(process.env.RESEND_API_KEY);

export async function POST(request: NextRequest) {
  try {
    const body = await request.json();

    const { email, report } = body as {
      email: string;
      report: PublicReport;
    };

    // Validate email
    if (
      typeof email !== "string" ||
      !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email) ||
      email.length > 254
    ) {
      return NextResponse.json(
        { message: "Please enter a valid email address." },
        { status: 400 }
      );
    }

    // Validate report
    if (
      !report ||
      !Number.isFinite(report.currentMonthlySpend) ||
      !Number.isFinite(report.optimizedMonthlySpend) ||
      report.currentMonthlySpend < 0 ||
      report.optimizedMonthlySpend < 0 ||
      !Array.isArray(report.recommendedModels) ||
      !Array.isArray(report.techniqueSavings)
    ) {
      return NextResponse.json(
        { message: "Invalid report data." },
        { status: 400 }
      );
    }

    // Whitelist public information
    const publicReport: PublicReport = {
      currentMonthlySpend: report.currentMonthlySpend,
      optimizedMonthlySpend: report.optimizedMonthlySpend,

      recommendedModels: report.recommendedModels.map((item) => ({
        name: String(item.name),
        provider: String(item.provider),
        monthlyCost: Number(item.monthlyCost),
        quality: item.quality,
        speed: item.speed,
        reason: item.reason,
      })),

      techniqueSavings: report.techniqueSavings.map((item) => ({
        technique: String(item.technique),
        savings: Number(item.savings),
      })),
    };

    await connectDB();

    // Generate an unpredictable public ID
    const publicId = randomBytes(16).toString("hex");

    // Save report
    await Report.create({
      publicId,
      email: email.toLowerCase().trim(),
      publicReport,
    });

    const baseUrl =
      process.env.NEXT_PUBLIC_APP_URL || "http://localhost:3000";

    const reportUrl = `${baseUrl}/report/${publicId}`;

    // Send report email
    let emailSent = false;

    try {
      const { error } = await resend.emails.send({
        from: process.env.RESEND_FROM_EMAIL!,
        to: email,
        subject: "Your AI Savings Report",
        text: `
Hello!

Your AI savings report is ready.

Current monthly spending: $${publicReport.currentMonthlySpend}
Optimised monthly spending: $${publicReport.optimizedMonthlySpend}

Monthly savings: $${publicReport.currentMonthlySpend - publicReport.optimizedMonthlySpend}

Annual savings: $${(publicReport.currentMonthlySpend - publicReport.optimizedMonthlySpend) * 12}

View your complete report here:

${reportUrl}

Thank you for using our AI Cost Optimisation Platform.
        `,
      });

      if (!error) {
        emailSent = true;
      } else {
        console.error("Resend error:", error);
      }
    } catch (emailError) {
      console.error("Email sending failed:", emailError);
    }

    return NextResponse.json(
      {
        success: true,
        message: emailSent
          ? "Report saved and email sent successfully!"
          : "Report saved, but email delivery failed.",
        emailSent,
        reportUrl,
      },
      { status: 201 }
    );

  } catch (error) {
    console.error("Report API error:", error);

    return NextResponse.json(
      { message: "Unable to save report." },
      { status: 500 }
    );
  }
}
