import { NextRequest, NextResponse } from "next/server";
import { DocumentProcessorServiceClient } from "@google-cloud/documentai";
import { extractTransactions } from "@/app/lib/parseTransactions";

export const runtime = "nodejs";

export async function POST(req: NextRequest) {
  try {
    const body = await req.json();
    const { fileBase64 } = body;

    if (!fileBase64) {
      return NextResponse.json(
        { error: "Missing fileBase64" },
        { status: 400 }
      );
    }

    const credentials = JSON.parse(
      Buffer.from(
        process.env.GOOGLE_SERVICE_ACCOUNT_KEY_BASE64!,
        "base64"
      ).toString("utf8")
    );

    const client = new DocumentProcessorServiceClient({ credentials });

    // IMPORTANT: Do NOT append :process
    const name = `projects/${process.env.GOOGLE_PROJECT_ID}/locations/us/processors/${process.env.DOCAI_PROCESSOR_ID}`;

    const request = {
      name,
      rawDocument: {
        content: fileBase64,
        mimeType: "application/pdf",
      },
    };

    const [result] = await client.processDocument(request);

    const transactions = extractTransactions(result.document);

    return NextResponse.json({
      raw: result.document, // optional, remove in production
      transactions,
    });
  } catch (err: any) {
    console.error("DocAI Error:", err);
    return NextResponse.json({ error: err.message }, { status: 500 });
  }
}
