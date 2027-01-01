import { certificateTemplate, CertificateData } from "../reports/template/certificate.template.js";
import { ReportsRepository } from "../repositories/report.repository.js";
import { UserRepository } from "../repositories/user.repository.js";
import { PdfGenerator } from "../reports/generator/pdf.generator.js";

export class ReportsService {
    private reportsRepository = new ReportsRepository();
    private userRepository = new UserRepository();
    private pdfGenerator = new PdfGenerator();

    async dataCertificate(user_id: string) {
        if (user_id === '') throw new Error('O ID do usuário está vazio.');

        const userExist = await this.userRepository.findById(user_id);

        if (!userExist) throw new Error('Não foi possível localizar usuário com esse ID.');

        const data = await this.reportsRepository.dataCertificate(user_id) as CertificateData[];

        if (data.length === 0) throw new Error('Usuário não concluiu o curso.')

        return data[0]
    }

    async generateCertificate(user_id: string): Promise<Buffer> {
        const data = await this.dataCertificate(user_id);

        const html = certificateTemplate(data);

        return this.pdfGenerator.generate(html);
    }

}