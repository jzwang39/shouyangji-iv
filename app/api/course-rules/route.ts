import { NextResponse } from "next/server";
import { query } from "@/lib/db";

export async function GET() {
  try {
    const rules = await query(
      "SELECT id, rule_name AS name, lesson_count, rule_content, created_at, updated_at FROM course_rules ORDER BY created_at DESC"
    );
    return NextResponse.json(rules);
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}

export async function POST(request: Request) {
  try {
    const { name, lesson_count, rule_content } = await request.json();
    const normalizedName = String(name ?? "").trim();
    const normalizedRuleContent = String(rule_content ?? "").trim();
    const normalizedLessonCount = Number(lesson_count);
    if (!normalizedName || !normalizedRuleContent || normalizedLessonCount <= 0) {
      return NextResponse.json({ error: "Missing fields" }, { status: 400 });
    }
    await query(
      "INSERT INTO course_rules (rule_name, lesson_count, rule_content) VALUES (?, ?, ?)",
      [normalizedName, normalizedLessonCount, normalizedRuleContent]
    );
    return NextResponse.json({ message: "Course rule created successfully" });
  } catch (error: any) {
    return NextResponse.json({ error: error.message }, { status: 500 });
  }
}
