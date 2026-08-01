import { Resend } from "resend";
import { NextResponse } from "next/server";

// 通知の宛先（自分の受信用メールアドレス）
const TO_EMAIL = process.env.CONTACT_TO_EMAIL;
// 送信元アドレス。独自ドメインをResendで検証していない場合は
// Resendが用意しているテスト用アドレスを使う。
const FROM_EMAIL = process.env.CONTACT_FROM_EMAIL || "onboarding@resend.dev";

export async function POST(request) {
  let body;
  try {
    body = await request.json();
  } catch {
    return NextResponse.json(
      { ok: false, error: "リクエストの形式が不正です。" },
      { status: 400 }
    );
  }

  const name = (body?.name ?? "").trim();
  const email = (body?.email ?? "").trim();
  const message = (body?.message ?? "").trim();

  if (!name || !email || !message) {
    return NextResponse.json(
      { ok: false, error: "名前・メールアドレス・お問い合わせ内容を入力してください。" },
      { status: 400 }
    );
  }

  if (!process.env.RESEND_API_KEY || !TO_EMAIL) {
    console.error(
      "RESEND_API_KEY または CONTACT_TO_EMAIL が設定されていません。.env.local を確認してください。"
    );
    return NextResponse.json(
      { ok: false, error: "サーバー側の設定が未完了です。時間をおいて再度お試しください。" },
      { status: 500 }
    );
  }

  try {
    const resend = new Resend(process.env.RESEND_API_KEY);

    // 1) 自分宛：お問い合わせ通知メール
    //    返信(reply)すると相手のメールアドレスに直接届くようreplyToを設定
    const notifyResult = await resend.emails.send({
      from: FROM_EMAIL,
      to: TO_EMAIL,
      replyTo: email,
      subject: `【AK_dot_com】お問い合わせ：${name} 様より`,
      text: [
        "Webサイトのお問い合わせフォームより送信がありました。",
        "",
        `名前　　　： ${name}`,
        `メール　　： ${email}`,
        "",
        "----------",
        message,
        "----------",
      ].join("\n"),
    });

    // Resend SDKはAPIエラー時に例外を投げず、戻り値の error に格納して返す仕様のため
    // ここで明示的にチェックする（そのままだと失敗が「成功」扱いになってしまう）。
    if (notifyResult.error) {
      throw new Error(notifyResult.error.message || "通知メールの送信に失敗しました。");
    }

    // 2) 相手宛：内容確認の自動返信メール
    const autoReplyResult = await resend.emails.send({
      from: FROM_EMAIL,
      to: email,
      subject: "【AK_dot_com】お問い合わせありがとうございます",
      text: [
        `${name} 様`,
        "",
        "このたびはお問い合わせいただき、誠にありがとうございます。",
        "以下の内容で承りました。内容を確認のうえ、担当より改めてご連絡いたします。",
        "",
        "----------",
        message,
        "----------",
        "",
        "※本メールは自動送信されています。心当たりのない場合はお手数ですが破棄してください。",
        "",
        "AK_dot_com",
      ].join("\n"),
    });

    if (autoReplyResult.error) {
      // 通知メールは届いているため、自動返信の失敗はログに残しつつ
      // ユーザーには送信成功として扱う（お問い合わせ自体は受理できているため）。
      console.error("Auto-reply send error:", autoReplyResult.error);
    }

    return NextResponse.json({ ok: true });
  } catch (error) {
    console.error("Contact form send error:", error);
    return NextResponse.json(
      { ok: false, error: "送信に失敗しました。時間をおいて再度お試しください。" },
      { status: 500 }
    );
  }
}