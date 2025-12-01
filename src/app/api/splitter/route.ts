
import { NextRequest, NextResponse } from 'next/server';
import ExcelJS from 'exceljs';
import JSZip from 'jszip';

async function copyWorksheet(originalSheet: ExcelJS.Worksheet, newWorkbook: ExcelJS.Workbook, originalWorkbook: ExcelJS.Workbook): Promise<void> {
    const newSheet = newWorkbook.addWorksheet(originalSheet.name, {
        pageSetup: originalSheet.pageSetup,
        views: originalSheet.views,
    });

    originalSheet.columns.forEach((col, index) => {
        const newCol = newSheet.getColumn(index + 1);
        newCol.width = col.width;
        newCol.style = col.style;
    });

    originalSheet.eachRow({ includeEmpty: true }, (row, rowNumber) => {
        const newRow = newSheet.getRow(rowNumber);
        newRow.height = row.height;
        newRow.style = row.style;

        row.eachCell({ includeEmpty: true }, (cell, colNumber) => {
            const newCell = newRow.getCell(colNumber);
            newCell.style = { ...cell.style };

            if (cell.formula) {
                newCell.value = { formula: cell.formula, result: cell.result };
            } else {
                newCell.value = cell.value;
            }
        });
    });

    originalSheet.model.merges.forEach(merge => {
        newSheet.mergeCells(merge);
    });

    originalSheet.getImages().forEach(image => {
        const img = originalWorkbook.getImage(image.imageId);
        const newImageId = newWorkbook.addImage({
            buffer: img.buffer,
            extension: img.extension,
        });
        newSheet.addImage(newImageId, image.range);
    });
}


export async function POST(req: NextRequest) {
  try {
    const formData = await req.formData();
    const file = formData.get('file') as File | null;

    if (!file) {
      return NextResponse.json({ error: 'No file uploaded' }, { status: 400 });
    }

    const arrayBuffer = await file.arrayBuffer();
    const workbook = new ExcelJS.Workbook();
    await workbook.xlsx.load(arrayBuffer);

    const zip = new JSZip();
    const promises: Promise<void>[] = [];

    workbook.eachSheet((worksheet) => {
      const p = new Promise<void>(async (resolve) => {
        const newWorkbook = new ExcelJS.Workbook();
        await copyWorksheet(worksheet, newWorkbook, workbook);
        const buffer = await newWorkbook.xlsx.writeBuffer();
        zip.file(`${worksheet.name}.xlsx`, buffer);
        resolve();
      });
      promises.push(p);
    });

    await Promise.all(promises);

    const zipBuffer = await zip.generateAsync({ type: 'nodebuffer' });

    return new NextResponse(zipBuffer, {
      status: 200,
      headers: {
        'Content-Type': 'application/zip',
        'Content-Disposition': 'attachment; filename="split-sheets.zip"',
      },
    });

  } catch (error) {
    console.error(error);
    return NextResponse.json({ error: 'Failed to process the file' }, { status: 500 });
  }
}
