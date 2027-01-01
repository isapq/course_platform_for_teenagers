import { api } from "./api";

export async function generateCertificate (userId: string) {
  const response = await api.get(
    `/reports/generateCertificate/${userId}`,
    {
      responseType: "blob",
    }
  );

  const file = new Blob([response.data], {
    type: "application/pdf",
  });

  const url = window.URL.createObjectURL(file);

  const link = document.createElement("a");
  link.href = url;
  link.download = "certificado.pdf";

  document.body.appendChild(link);
  link.click();

  link.remove();
  window.URL.revokeObjectURL(url);
};