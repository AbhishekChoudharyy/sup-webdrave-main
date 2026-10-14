import { NextRequest, NextResponse } from "next/server";
import { connectDB } from "@/lib/mongodb";
import { Lead } from "@/models/Lead";
import { Resend } from "resend";

const resend = process.env.RESEND_API_KEY ? new Resend(process.env.RESEND_API_KEY) : null;

export async function POST(req: NextRequest) {
    try {
        const body = await req.json();
        const { 
            name, email, brandName, phone, instagram, requirement, 
            source, service, utm_source, utm_medium, utm_campaign, 
            utm_content, utm_term 
        } = body;

        // 1. Connect to DB
        await connectDB();

        // 2. Save Lead to MongoDB
        const newLead = await Lead.create({
            name,
            email,
            brandName,
            phone,
            instagram,
            requirement,
            source,
            service,
            utm_source,
            utm_medium,
            utm_campaign,
            utm_content,
            utm_term,
        });

        // 3. Send Email Notification via Resend
        if (resend) {
            try {
                await resend.emails.send({
                    from: "SUP Website <aman@socialupmarketing.in>",
                    to: process.env.NOTIFICATION_EMAIL || "aman@socialupmarketing.in",
                    subject: `New Lead: ${name} from ${brandName || "Website"}`,
                    html: `
                        <div style="font-family: sans-serif; padding: 20px; color: #333;">
                            <h2 style="color: #000;">New Inquiry Received</h2>
                            <p><strong>Name:</strong> ${name}</p>
                            <p><strong>Email:</strong> ${email}</p>
                            <p><strong>Brand:</strong> ${brandName || "N/A"}</p>
                            <p><strong>Phone:</strong> ${phone || "N/A"}</p>
                            <p><strong>Instagram:</strong> ${instagram || "N/A"}</p>
                            <p><strong>Service:</strong> ${service || "General"}</p>
                            <p><strong>Source:</strong> ${source || "Website"}</p>
                            <hr />
                            <p><strong>Requirement:</strong><br />${requirement || "No specific requirement provided."}</p>
                            <hr />
                            <p style="font-size: 12px; color: #666;">
                                UTM Params: ${utm_source || "none"} | ${utm_medium || "none"} | ${utm_campaign || "none"}
                            </p>
                        </div>
                    `,
                });
            } catch (emailError) {
                console.error("Failed to send email:", emailError);
                // We still return success because the lead was saved to DB
            }
        } else {
            console.warn("RESEND_API_KEY not found. Skipping email notification.");
        }

        return NextResponse.json({ success: true, leadId: newLead._id });
    } catch (error: any) {
        console.error("Lead API Error:", error);
        return NextResponse.json(
            { success: false, error: error.message || "Something went wrong" },
            { status: 500 }
        );
    }
}
