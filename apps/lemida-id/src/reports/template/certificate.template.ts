
import { readFileSync } from "node:fs";

export interface CertificateData {
    first_name: string;
    last_name: string;
    course_name: string;
    institution_name: string;
}

export function certificateTemplate(data: CertificateData): string {
    const escapeHtml = (value: string) =>
        value.replace(/[&<>"']/g, (char) => {
            const entities: Record<string, string> = {
                "&": "&amp;",
                "<": "&lt;",
                ">": "&gt;",
                '"': "&quot;",
                "'": "&#39;",
            };

            return entities[char];
        });


    const fullName = escapeHtml(
        `${data.first_name.toUpperCase()} ${data.last_name.toUpperCase()}`
    );

    const courseName = escapeHtml(data.course_name);
    const institutionName = escapeHtml(data.institution_name);

    const logoPath =
        "src/reports/template/assets/lemida_sem_fundo.svg";

    const logoSvg = readFileSync(logoPath).toString("base64");
    const logoSrc = `data:image/svg+xml;base64,${logoSvg}`;

    const issueDate = new Intl.DateTimeFormat("pt-BR", {
        timeZone: "America/Sao_Paulo",
        day: "2-digit",
        month: "long",
        year: "numeric",
    }).format(new Date());

    return `
        <!DOCTYPE html>
        <html lang="pt-BR">
        <head>
            <meta charset="UTF-8" />

            <style>
                @page {
                    size: A4 landscape;
                    margin: 0;
                }

                * {
                    box-sizing: border-box;
                }

                body {
                    margin: 0;
                    font-family: Arial, Helvetica, sans-serif;
                    color: #17472b;
                }

                .certificate {
                    position: relative;
                    width: 297mm;
                    height: 210mm;
                    padding: 22mm 25mm;
                    overflow: hidden;
                    text-align: center;
                    background:
                        radial-gradient(
                            ellipse at center,
                            #ffffff 40%,
                            #f1f8e9 100%
                        );
                    border: 5px solid #218447;
                }

                .certificate::before {
                    content: "";
                    position: absolute;
                    top: 0;
                    right: 0;
                    width: 70mm;
                    height: 5mm;
                    background: #f2c94c;
                }

                .certificate::after {
                    content: "";
                    position: absolute;
                    bottom: 0;
                    left: 0;
                    width: 85mm;
                    height: 5mm;
                    background: #218447;
                }

                .brand {
                    position: absolute;
                    top: 12mm;
                    left: 18mm;
                    width: 48mm;
                    height: 22mm;
                    object-fit: contain;
                    object-position: left center;
                }

                .seal {
                    position: absolute;
                    top: 15mm;
                    right: 22mm;
                    width: 27mm;
                    height: 27mm;
                    border: 2px solid #d8ad25;
                    outline: 1px solid #d8ad25;
                    outline-offset: 3px;
                    border-radius: 50%;
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    color: #218447;
                    font-size: 10px;
                    font-weight: bold;
                    line-height: 1.5;
                    transform: rotate(8deg);
                }

                .content {
                    padding-top: 24mm;
                }

                .eyebrow {
                    color: #218447;
                    font-size: 11px;
                    letter-spacing: 4px;
                    text-transform: uppercase;
                }

                h1 {
                    margin: 8px 0 0;
                    color: #17472b;
                    font-size: 43px;
                    font-weight: 800;
                    letter-spacing: 3px;
                }

                .subtitle {
                    display: flex;
                    align-items: center;
                    justify-content: center;
                    gap: 12px;
                    margin-top: 5px;
                    color: #218447;
                    font-size: 13px;
                    letter-spacing: 4px;
                }

                .subtitle::before,
                .subtitle::after {
                    content: "";
                    width: 25mm;
                    height: 1px;
                    background: #d8ad25;
                }

                .intro {
                    margin-top: 19px;
                    font-size: 17px;
                }

                .student {
                    margin: 12px 0;
                    padding: 0 8px 8px;
                    border-bottom: 2px solid #d8ad25;
                    color: #17472b;
                    font-size: 30px;
                    font-weight: bold;
                    overflow-wrap: anywhere;
                }

                .description {
                    max-width: 225mm;
                    margin: 0 auto;
                    font-size: 16px;
                    line-height: 1.7;
                }

                .highlight {
                    color: #218447;
                    font-weight: bold;
                }

                .congratulations {
                    margin-top: 12px;
                    color: #55783f;
                    font-size: 14px;
                    font-style: italic;
                }

                .date {
                    margin-top: 18px;
                    font-size: 12px;
                    color: #55783f;
                }

                .motto {
                    position: absolute;
                    bottom: 9mm;
                    left: 0;
                    right: 0;
                    color: #218447;
                    font-size: 10px;
                    letter-spacing: 1px;
                }

                .watermark {
                    position: absolute;
                    right: -12mm;
                    bottom: 10mm;
                    color: rgba(33, 132, 71, 0.045);
                    font-size: 100px;
                    font-weight: 800;
                    transform: rotate(-15deg);
                    pointer-events: none;
                }
            </style>
        </head>

        <body>
            <main class="certificate">
                <img
                    class="brand"
                    src="${logoSrc}"
                    alt="Logo Lemida"
                />

                <div class="seal">
                    LEMIDA<br />CONCLUSÃO
                </div>

                <div class="watermark">L</div>

                <section class="content">
                    <div class="eyebrow">
                        Reconhecimento acadêmico
                    </div>

                    <h1>CERTIFICADO</h1>

                    <div class="subtitle">
                        DE CONCLUSÃO DE CURSO
                    </div>

                    <div class="intro">
                        Certificamos que
                    </div>

                    <div class="student">
                        ${fullName}
                    </div>

                    <p class="description">
                        concluiu com êxito o curso
                        <span class="highlight">${courseName}</span>,
                        promovido pela instituição
                        <span class="highlight">${institutionName}</span>.
                    </p>

                    <div class="congratulations">
                        Parabéns por essa conquista!
                    </div>

                    <div class="date">
                        Emitido em ${issueDate}
                    </div>
                </section>

                <div class="motto">
                    Aprender hoje. Construir um amanhã melhor.
                </div>
            </main>
        </body>
        </html>
    `;
}
