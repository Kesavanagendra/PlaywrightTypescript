import fs from 'fs';
import * as Excel from 'xlsx';

interface TestRecord {
    Skill1: string,
    Skill2: string,
    status: string,
    rowIndex: number
};

export function readExcelFile1(filePath: string) {

    // Read the excel file as Binary string
    const file1 = fs.readFileSync(filePath);

    // parse into workbook
    const workbookType = Excel.read(file1);


    // // // Get first sheet
    const sheetName = workbookType.SheetNames[0];
    const sheet = workbookType.Sheets[sheetName];

    // // //convert sheet into json
    const rawdata: any[] = Excel.utils.sheet_to_json(sheet, { header: 1 });

    // // // convert raw data into TestRecord
    const records : TestRecord[] = rawdata.slice(1).map((column : any , index : number) => ({
        Skill1 : column[0],
        Skill2 : column[1],
        status : column[2],
        rowIndex : index + 1
    })) as TestRecord[];
    return { records, workbookType, sheetName};
}