import { jsPDF } from "jspdf";
import { applyPlugin } from "jspdf-autotable";
applyPlugin(jsPDF);

export function exportPdf({ title, columns, rows }) {
  const doc = new jsPDF({ orientation: "landscape", unit: "mm", format: "a4" });

  const now = new Date();
  const dateStr = now.toLocaleDateString("es-ES", {
    year: "numeric", month: "long", day: "numeric", hour: "2-digit", minute: "2-digit",
  });

  const pageW = doc.internal.pageSize.getWidth();
  const marginX = 6.35;
  const bodyW = pageW - marginX * 2;

  doc.setFontSize(16.5);
  doc.setTextColor(11, 28, 48);
  doc.setFont("helvetica", "bold");
  doc.text(title, marginX, 11);

  doc.setFontSize(8.25);
  doc.setTextColor(118, 119, 125);
  doc.setFont("helvetica", "normal");
  doc.text("Generado el " + dateStr, marginX, 16);

  doc.setDrawColor(253, 101, 30);
  doc.setLineWidth(0.8);
  doc.line(marginX, 20, pageW - marginX, 20);

  const headRows = columns.map((c) => ({ content: c }));
  const bodyRows = rows.map((row) =>
    row.map((cell) => ({ content: cell != null ? String(cell) : "" }))
  );

  doc.autoTable({
    head: [headRows],
    body: bodyRows,
    startY: 26,
    margin: { left: marginX, right: marginX },
    tableWidth: bodyW,
    theme: "plain",
    styles: {
      font: "helvetica",
      fontSize: 8.25,
      cellPadding: { top: 2.6, bottom: 2.6, left: 3.2, right: 3.2 },
      lineColor: [240, 244, 255],
      lineWidth: { bottom: 0.26 },
      textColor: [11, 28, 48],
    },
    headStyles: {
      fontSize: 8.25,
      fontStyle: "bold",
      textColor: [118, 119, 125],
      lineColor: [229, 238, 255],
      lineWidth: { bottom: 0.53 },
      fillColor: false,
      halign: "left",
      cellPadding: { top: 2.6, bottom: 2.6, left: 3.2, right: 3.2 },
    },
    didParseCell: (data) => {
      if (data.section === "body" && data.row.index === data.table.body.length - 1) {
        data.cell.styles.lineWidth = { bottom: 0 };
      }
    },
    tableLineColor: [229, 238, 255],
    tableLineWidth: 0,
  });

  const finalY = (doc.lastAutoTable && doc.lastAutoTable.finalY) || 50;

  doc.setDrawColor(229, 238, 255);
  doc.setLineWidth(0.26);
  doc.line(marginX, finalY + 7.9, pageW - marginX, finalY + 7.9);

  doc.setFontSize(7.5);
  doc.setTextColor(118, 119, 125);
  doc.setFont("helvetica", "normal");
  doc.text(
    "AutoParts Pro - Sistema de Informacion para Recomendacion y Calificacion de Piezas de Repuestos",
    pageW / 2,
    finalY + 11.5,
    { align: "center" }
  );

  const pages = doc.internal.getNumberOfPages();
  for (let i = 1; i <= pages; i++) {
    doc.setPage(i);
    doc.setFontSize(7.5);
    doc.setTextColor(118, 119, 125);
    doc.setFont("helvetica", "normal");
    doc.text("Pagina " + i + " de " + pages, pageW - marginX, doc.internal.pageSize.getHeight() - marginX, { align: "right" });
  }

  const safeName = title.replace(/[^a-zA-Z0-9_\- ]/g, "").slice(0, 60).replace(/\s+/g, "_");
  doc.save(safeName + ".pdf");
}
