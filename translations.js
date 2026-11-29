/*
 * HOW TO ADD A NEW TEXT TO THE WEBSITE
 * 1. Write the text in ENGLISH in index.html, as usual. No extra attributes needed.
 * 2. Copy the exact English text into this file as a new line:
 *      "Your English text": { de: "Deutsche Übersetzung", ja: "日本語訳" },
 * 3. Save, upload, done. The language switcher picks it up automatically.
 *
 * If a line is missing, the text simply stays in English.
 * Open the browser console (F12) after switching language: it lists every text that is still missing.
 */
const TRANSLATIONS = {
  // ---------- Header / navigation ----------
  "Adult Animation Studio": { de: "Adult-Animationsstudio", ja: "アダルトアニメーションスタジオ" },
  "About Us": { de: "Über uns", ja: "私たちについて" },
  "Our Works": { de: "Unsere Werke", ja: "作品紹介" },
  "Contact": { de: "Kontakt", ja: "お問い合わせ" },
  "Imprint": { de: "Impressum", ja: "運営者情報" },
  "Language": { de: "Sprache", ja: "言語" },

  // ---------- About ----------
  "Dark Narrative & Cinematic Animation": { de: "Düstere Erzählungen & filmische Animation", ja: "ダークな物語とシネマティック・アニメーション" },
  "Where passion is woven.": { de: "Hier wird Leidenschaft gewebt.", ja: "情熱を紡ぐ場所。" },
  "Crimson Loom is a hentai/manga studio that crafts erotic stories with meticulous detail and intense atmosphere. We intertwine strong characters, rich visuals, and unrestrained desire into works that get under your skin — raw, sensual, and uncompromising.": {
    de: "Crimson Loom ist ein Hentai-/Manga-Studio, das erotische Geschichten mit akribischem Detail und intensiver Atmosphäre erschafft. Wir verweben starke Charaktere, opulente Bilder und ungezügeltes Verlangen zu Werken, die unter die Haut gehen – roh, sinnlich und kompromisslos.",
    ja: "Crimson Loomは、緻密なディテールと濃密な空気感でエロティックな物語を紡ぐ、成人向けアニメ・マンガスタジオです。力強いキャラクター、豊かなビジュアル、抑えきれない欲望を織り合わせ、心の奥に染み込む作品を生み出します。生々しく、官能的で、妥協しません。"
  },
  "More detailed information on the focus on adult animation, complex world-building concepts, visual aesthetics, dark storylines, and top-tier frame-by-frame animation artistry.": {
    de: "Ausführlichere Informationen zu unserem Schwerpunkt auf Adult-Animation, komplexen Weltenbau-Konzepten, visueller Ästhetik, düsteren Handlungen und erstklassiger Einzelbild-Animationskunst.",
    ja: "成人向けアニメーション、緻密な世界観の構築、ビジュアル美学、ダークなストーリー、そしてフレーム単位で描き込む最高水準のアニメーション表現に重点を置いています。"
  },
  "View Works": { de: "Werke ansehen", ja: "作品を見る" },
  "Get in Touch": { de: "Kontakt aufnehmen", ja: "お問い合わせはこちら" },
  "Adult Animation": { de: "Adult-Animation", ja: "アダルトアニメーション" },
  "Visual style": { de: "Visueller Stil", ja: "ビジュアルスタイル" },
  "Dark, sensual adult animation and hentai—spanning genres from dark fantasy and cyberpunk to other grim styles. Strong contrasts, deep shadows, and intense shades of red and purple. Detailed, atmospheric, and raw: crisp lines meet soft, erotic forms. Every frame features top-tier, frame-by-frame animation.": {
    de: "Düstere, sinnliche Adult-Animation und Hentai – von Dark Fantasy über Cyberpunk bis hin zu weiteren düsteren Stilen. Starke Kontraste, tiefe Schatten und intensive Rot- und Violetttöne. Detailreich, atmosphärisch und roh: klare Linien treffen auf weiche, erotische Formen. Jedes Bild bietet erstklassige Einzelbild-Animation.",
    ja: "ダークで官能的な成人向けアニメーション。ダークファンタジーやサイバーパンクをはじめ、重厚な世界観のジャンルを手がけます。強いコントラスト、深い影、鮮烈な赤と紫。緻密で、雰囲気があり、生々しい。くっきりとした線と柔らかな官能的フォルムが出会います。すべてのフレームに最高水準のコマ単位のアニメーションを。"
  },
  "Storytelling": { de: "Storytelling", ja: "ストーリーテリング" },
  "At Crimson Loom, we build narrative tension that escalates slowly and deliberately, rather than revealing everything at once. We prioritize psychological depth and the internal conflicts that drive our characters from within. Dialogue and moments of silence carry just as much weight as action-packed scenes. The result is stories that leave a lasting impression and stay with the audience long after the experience ends.": {
    de: "Bei Crimson Loom bauen wir Spannung langsam und bewusst auf, statt alles auf einmal zu enthüllen. Wir legen Wert auf psychologische Tiefe und die inneren Konflikte, die unsere Figuren von innen heraus antreiben. Dialoge und stille Momente haben genauso viel Gewicht wie actiongeladene Szenen. So entstehen Geschichten, die einen bleibenden Eindruck hinterlassen und das Publikum noch lange nach dem Erlebnis begleiten.",
    ja: "Crimson Loomでは、すべてを一度に明かすのではなく、ゆっくりと意図的に高まっていく物語の緊張感を大切にしています。心理的な深みと、キャラクターを内側から突き動かす葛藤を重視。台詞や沈黙の瞬間も、アクションシーンと同じだけの重みを持ちます。その結果、観終えた後も長く心に残る物語が生まれます。"
  },
  "Full Pipeline": { de: "Komplette Produktionskette", ja: "一貫制作体制" },
  "At Crimson Loom, we manage the entire production process, from the initial idea to the finished film. Concept, script, storyboard, animation, and post-production all take place under one roof. This allows us to maintain full control over quality, timing, and artistic vision, ensuring every project is executed seamlessly from start to finish.": {
    de: "Bei Crimson Loom steuern wir den gesamten Produktionsprozess – von der ersten Idee bis zum fertigen Film. Konzept, Drehbuch, Storyboard, Animation und Postproduktion finden unter einem Dach statt. So behalten wir die volle Kontrolle über Qualität, Zeitplan und künstlerische Vision und setzen jedes Projekt nahtlos von Anfang bis Ende um.",
    ja: "Crimson Loomでは、最初のアイデアから完成作品まで、制作工程のすべてを自社で管理しています。コンセプト、脚本、絵コンテ、アニメーション、ポストプロダクションまで、ひとつの屋根の下で完結。品質、スケジュール、芸術的ビジョンを完全にコントロールし、すべてのプロジェクトを最初から最後までシームレスに仕上げます。"
  },
  "Animation is the most honest form of telling adult stories—raw, visual, and uncompromising.": {
    de: "Animation ist die ehrlichste Form, Geschichten für Erwachsene zu erzählen – roh, visuell und kompromisslos.",
    ja: "アニメーションは、大人の物語を語る最も正直な手段です。生々しく、視覚的で、妥協がありません。"
  },

  // ---------- Works ----------
  "Portfolio & Productions": { de: "Portfolio & Produktionen", ja: "ポートフォリオ＆制作実績" },
  "In production": { de: "In Produktion", ja: "制作中" },
  "We have not released any projects yet. Here is a first look at what we are working on.": { de: "Wir haben noch keine Projekte veröffentlicht. Hier ein erster Einblick, woran wir arbeiten.", ja: "まだ公開された作品はありません。現在取り組んでいるプロジェクトを少しだけご紹介します。" },
  "Our first project is currently in production. More details will follow soon.": { de: "Unser erstes Projekt befindet sich derzeit in Produktion. Weitere Details folgen in Kürze.", ja: "最初のプロジェクトは現在制作中です。詳細は近日公開予定です。" },
  "Format: To be announced": { de: "Format: Wird noch bekannt gegeben", ja: "形式：未定" },
  "Release: To be announced": { de: "Veröffentlichung: Wird noch bekannt gegeben", ja: "公開：未定" },
  "Secret Project": { de: "Geheimes Projekt", ja: "シークレットプロジェクト" },
  "This project is still a secret and will be released at a later date.": { de: "Dieses Projekt ist noch geheim und wird zu einem späteren Zeitpunkt veröffentlicht.", ja: "このプロジェクトはまだ秘密で、後日公開予定です。" },
  "Release: At a later date": { de: "Veröffentlichung: Zu einem späteren Zeitpunkt", ja: "公開：後日" },
  "Status: Secret": { de: "Status: Geheim", ja: "状況：シークレット" },
  "Further projects in preparation": { de: "Weitere Projekte in Vorbereitung", ja: "新プロジェクト準備中" },
  "Further information will follow soon.": { de: "Weitere Informationen folgen in Kürze.", ja: "詳細は近日公開予定です。" },

  // ---------- Contact ----------
  "Contact & Business": { de: "Kontakt & Business", ja: "お問い合わせ＆ビジネス" },
  "Inquiries": { de: "Anfragen", ja: "ご依頼・ご相談" },
  "Are you planning a project, looking for collaborations, or interested in booking our animation studio? Send us a message.": {
    de: "Planst du ein Projekt, suchst du Kooperationen oder interessierst du dich für eine Buchung unseres Animationsstudios? Schreib uns eine Nachricht.",
    ja: "プロジェクトのご計画、コラボレーションのご希望、当スタジオへのご依頼などございましたら、ぜひメッセージをお送りください。"
  },
  "Name / Company": { de: "Name / Firma", ja: "お名前／会社名" },
  "e.g. John Doe / Studio X": { de: "z. B. Max Mustermann / Studio X", ja: "例：山田太郎／スタジオX" },
  "Email Address": { de: "E-Mail-Adresse", ja: "メールアドレス" },
  "your-email@domain.com": { de: "deine-email@domain.com", ja: "you@example.com" },
  "Type of Inquiry": { de: "Art der Anfrage", ja: "お問い合わせの種類" },
  "Commissioned Animation / Commercial": { de: "Auftragsanimation / Commercial", ja: "アニメーション制作依頼／商業案件" },
  "Collaboration / Co-Production": { de: "Kollaboration / Co-Produktion", ja: "コラボレーション／共同制作" },
  "Press / Media Inquiry": { de: "Presse- / Medienanfrage", ja: "報道・メディアのお問い合わせ" },
  "General Inquiry": { de: "Allgemeine Anfrage", ja: "一般のお問い合わせ" },
  "Your Message": { de: "Deine Nachricht", ja: "メッセージ" },
  "Briefly describe your project, wishes, or ideas here...": { de: "Beschreibe hier kurz dein Projekt, deine Wünsche oder Ideen...", ja: "プロジェクトのご希望やアイデアを簡単にお書きください…" },
  "Send Inquiry": { de: "Anfrage absenden", ja: "送信する" },
  "Sending...": { de: "Wird gesendet...", ja: "送信中…" },
  "Thank you for your message! We will get back to you shortly.": { de: "Vielen Dank für deine Nachricht! Wir melden uns in Kürze bei dir.", ja: "メッセージありがとうございます！近日中にご連絡いたします。" },
  "Something went wrong. Please try again or write to us directly by email.": { de: "Etwas ist schiefgelaufen. Bitte versuche es erneut oder schreibe uns direkt per E-Mail.", ja: "エラーが発生しました。もう一度お試しいただくか、メールで直接ご連絡ください。" },
  "Direct Email Contact": { de: "Direkter E-Mail-Kontakt", ja: "メールでのお問い合わせ" },
  "Location / Studio": { de: "Standort / Studio", ja: "所在地／スタジオ" },

  // ---------- Imprint (the long legal paragraphs stay English on purpose) ----------
  "Legal": { de: "Rechtliches", ja: "法的情報" },
  "Information according to § 5 TMG": { de: "Angaben gemäß § 5 TMG", ja: "§5 TMGに基づく情報" },
  "Owner: Dusan Dobric": { de: "Inhaber: Dusan Dobric", ja: "代表者：Dusan Dobric" },
  "Phone: +43 660 5544419": { de: "Telefon: +43 660 5544419", ja: "電話：+43 660 5544419" },
  "Email: crimsonloom.business@gmail.com": { de: "E-Mail: crimsonloom.business@gmail.com", ja: "メール：crimsonloom.business@gmail.com" },
  "VAT identification number": { de: "Umsatzsteuer-Identifikationsnummer", ja: "VAT登録番号" },
  "Responsible for the content according to § 55 Para. 2 RStV": { de: "Verantwortlich für den Inhalt gemäß § 55 Abs. 2 RStV", ja: "§55第2項RStVに基づくコンテンツ責任者" },
  "Liability for Content": { de: "Haftung für Inhalte", ja: "コンテンツに関する責任" },
  "Copyright": { de: "Urheberrecht", ja: "著作権" },

  // ---------- Newsletter ----------
  "Newsletter": { de: "Newsletter", ja: "ニュースレター" },
  "A short message from us every Monday.": { de: "Jeden Montag eine kleine Nachricht von uns.", ja: "毎週月曜日に、私たちからのちょっとしたお知らせをお届けします。" },
  "Your email address": { de: "Deine E-Mail-Adresse", ja: "メールアドレス" },
  "I would like to receive the weekly newsletter by email. You can unsubscribe at any time.": { de: "Ich möchte den wöchentlichen Newsletter per E-Mail erhalten. Abmelden ist jederzeit möglich.", ja: "週刊ニュースレターをメールで受け取ることを希望します。配信停止はいつでも可能です。" },
  "Almost done! Please check your inbox (also your spam folder) and confirm your subscription.": { de: "Fast geschafft! Bitte schau in dein Postfach (auch im Spam-Ordner) und bestätige die Anmeldung.", ja: "あと少しです！受信トレイ（迷惑メールフォルダも含む）をご確認のうえ、登録の確認をお願いします。" },
  "Sorry, that did not work. Please try again later.": { de: "Das hat leider nicht geklappt. Bitte versuche es später noch einmal.", ja: "申し訳ありません、送信できませんでした。しばらくしてからもう一度お試しください。" },
  "Subscribe": { de: "Abonnieren", ja: "登録する" },

  // ---------- Footer ----------
  "All rights reserved.": { de: "Alle Rechte vorbehalten.", ja: "無断転載を禁じます。" },
  "Works": { de: "Werke", ja: "作品" },

  // ---------- Meta description (search results / link previews) ----------
  "CRIMSON LOOM is an Austrian animation studio specializing in adult animation, dark storylines, and distinct visual aesthetics.": {
    de: "CRIMSON LOOM ist ein österreichisches Animationsstudio, das auf Adult-Animation, düstere Geschichten und eine eigenständige visuelle Ästhetik spezialisiert ist.",
    ja: "CRIMSON LOOMは、成人向けアニメーション、ダークなストーリー、独自のビジュアル美学を専門とするオーストリアのアニメーションスタジオです。"
  },
  "Austrian animation studio specializing in adult animation, dark storylines, and distinct visual aesthetics.": {
    de: "Österreichisches Animationsstudio, spezialisiert auf Adult-Animation, düstere Geschichten und eine eigenständige visuelle Ästhetik.",
    ja: "成人向けアニメーション、ダークなストーリー、独自のビジュアル美学を専門とするオーストリアのアニメーションスタジオ。"
  },

  // ---------- Page titles (browser tab) ----------
  "CRIMSON LOOM — Adult Animation Studio": { de: "CRIMSON LOOM — Adult-Animationsstudio", ja: "CRIMSON LOOM — アダルトアニメーションスタジオ" },
  "Our Works — CRIMSON LOOM": { de: "Unsere Werke — CRIMSON LOOM", ja: "作品紹介 — CRIMSON LOOM" },
  "Contact — CRIMSON LOOM": { de: "Kontakt — CRIMSON LOOM", ja: "お問い合わせ — CRIMSON LOOM" },
  "Imprint — CRIMSON LOOM": { de: "Impressum — CRIMSON LOOM", ja: "運営者情報 — CRIMSON LOOM" }
};
