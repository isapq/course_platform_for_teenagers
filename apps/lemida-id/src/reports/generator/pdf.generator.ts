
import puppeteer from "puppeteer";

export class PdfGenerator {
    async generate(html: string): Promise<Buffer> {
        const browser = await puppeteer.launch({
            headless: true,
        });

        try {
            const page = await browser.newPage();

            await page.setContent(html, {
                waitUntil: "load",
            });

            const pdf = await page.pdf({
                format: "A4",
                landscape: true,
                printBackground: true,
                preferCSSPageSize: true,
                margin: {
                    top: "0",
                    right: "0",
                    bottom: "0",
                    left: "0",
                },
            });

            return Buffer.from(pdf);
        } finally {
            await browser.close();
        }
    }
}
