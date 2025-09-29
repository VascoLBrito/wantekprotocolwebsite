// import { NextResponse } from "next/server";
// import { Resend } from "resend";
// import sanitizeHtml from "sanitize-html";

// const resend = new Resend(process.env.RESEND_API_KEY);

// // rate limit simples em memória
// const ipRequests = new Map<string, { count: number; last: number }>();
// function isRateLimited(ip: string) {
//   const now = Date.now();
//   const windowMs = 60 * 1000; // 1 min
//   const limit = 5;
//   const record = ipRequests.get(ip) || { count: 0, last: now };

//   if (now - record.last > windowMs) {
//     ipRequests.set(ip, { count: 1, last: now });
//     return false;
//   }

//   record.count++;
//   record.last = now;
//   ipRequests.set(ip, record);
//   return record.count > limit;
// }

// export async function POST(req: Request) {
//   try {
//     const ip =
//       req.headers.get("x-forwarded-for")?.split(",")[0].trim() || "unknown";
//     if (isRateLimited(ip)) {
//       return NextResponse.json({ error: "Too many requests" }, { status: 429 });
//     }

//     const { name, email, message, company, token } = await req.json();

//     // Honeypot
//     if (company && String(company).trim() !== "") {
//       return NextResponse.json({ success: true }); // ignora bots
//     }

//     // Validações
//     if (
//       typeof name !== "string" ||
//       name.trim().length < 2 ||
//       name.length > 100
//     ) {
//       return NextResponse.json({ error: "Nome inválido" }, { status: 400 });
//     }
//     if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
//       return NextResponse.json({ error: "Email inválido" }, { status: 400 });
//     }
//     if (
//       typeof message !== "string" ||
//       message.trim().length < 5 ||
//       message.length > 2000
//     ) {
//       return NextResponse.json({ error: "Mensagem inválida" }, { status: 400 });
//     }

//     // Sanitização
//     const safeName = sanitizeHtml(name, {
//       allowedTags: [],
//       allowedAttributes: {},
//     });
//     const safeEmail = sanitizeHtml(email, {
//       allowedTags: [],
//       allowedAttributes: {},
//     });
//     const safeMessage = sanitizeHtml(message, {
//       allowedTags: [],
//       allowedAttributes: {},
//     });

//     // Envio via Resend
//     await resend.emails.send({
//       from: process.env.EMAIL_FROM || "Site <no-reply@seudominio.pt>",
//       to: process.env.EMAIL_TO || "geral@seudominio.pt",
//       subject: `📩 Novo contacto de ${safeName}`,
//       html: `
//         <h2>Novo contacto recebido</h2>
//         <p><b>Nome:</b> ${safeName}</p>
//         <p><b>Email:</b> ${safeEmail}</p>
//         <p><b>Mensagem:</b></p>
//         <p>${safeMessage}</p>
//       `,
//     });

//     return NextResponse.json({ success: true });
//   } catch (error) {
//     console.error("❌ Erro Resend:", error);
//     return NextResponse.json(
//       { error: "Erro ao enviar email" },
//       { status: 500 }
//     );
//   }
// }

import { NextResponse } from "next/server";
import { Resend } from "resend";
import sanitizeHtml from "sanitize-html";

const resend = new Resend(process.env.RESEND_API_KEY);

// rate limit simples em memória
const ipRequests = new Map<string, { count: number; last: number }>();
function isRateLimited(ip: string) {
  const now = Date.now();
  const windowMs = 60 * 1000; // 1 minuto
  const limit = 5; // máximo 5 req/min por IP
  const record = ipRequests.get(ip) || { count: 0, last: now };

  if (now - record.last > windowMs) {
    ipRequests.set(ip, { count: 1, last: now });
    return false;
  }

  record.count++;
  record.last = now;
  ipRequests.set(ip, record);
  return record.count > limit;
}

export async function POST(req: Request) {
  try {
    const ip =
      req.headers.get("x-forwarded-for")?.split(",")[0].trim() || "unknown";
    if (isRateLimited(ip)) {
      return NextResponse.json({ error: "Too many requests" }, { status: 429 });
    }

    const { name, email, message, company } = await req.json();

    // Honeypot
    if (company && String(company).trim() !== "") {
      return NextResponse.json({ success: true }); // ignora bots
    }

    // Validações básicas
    if (
      typeof name !== "string" ||
      name.trim().length < 2 ||
      name.length > 100
    ) {
      return NextResponse.json({ error: "Nome inválido" }, { status: 400 });
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
      return NextResponse.json({ error: "Email inválido" }, { status: 400 });
    }
    if (
      typeof message !== "string" ||
      message.trim().length < 5 ||
      message.length > 2000
    ) {
      return NextResponse.json({ error: "Mensagem inválida" }, { status: 400 });
    }

    // Sanitização
    const safeName = sanitizeHtml(name, {
      allowedTags: [],
      allowedAttributes: {},
    });
    const safeEmail = sanitizeHtml(email, {
      allowedTags: [],
      allowedAttributes: {},
    });
    const safeMessage = sanitizeHtml(message, {
      allowedTags: [],
      allowedAttributes: {},
    });

    // Envio via Resend
    await resend.emails.send({
      from: process.env.EMAIL_FROM || "Site <no-reply@seudominio.pt>",
      to: process.env.EMAIL_TO || "geral@seudominio.pt",
      subject: `📩 Novo contacto de ${safeName}`,
      html: `
        <h2>Novo contacto recebido</h2>
        <p><b>Nome:</b> ${safeName}</p>
        <p><b>Email:</b> ${safeEmail}</p>
        <p><b>Mensagem:</b></p>
        <p>${safeMessage}</p>
      `,
    });

    return NextResponse.json({ success: true });
  } catch (error) {
    console.error("❌ Erro Resend:", error);
    return NextResponse.json(
      { error: "Erro ao enviar email" },
      { status: 500 }
    );
  }
}
