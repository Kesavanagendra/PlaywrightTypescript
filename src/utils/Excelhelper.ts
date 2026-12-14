/*import fs from 'fs';
import * as Excel from 'xlsx';

interface TestRecord {
    Skill1 : string,
    Skill2 : string
}

export function readExcelFile(filePath : string){

    // Read the excel file as Binary string
    const file = fs.readFileSync(filePath);

    // parse into workbook
    const workbookType = Excel.read(file);
    
    // Get first sheet
    const sheet = workbookType.Sheets[workbookType.SheetNames[0]];

    //convert sheet into json
    const rawdata : any[] = Excel.utils.sheet_to_json(sheet , {header : 1});

    // convert raw data into TestRecord
   const records : TestRecord[] = rawdata.slice(1).map((column : any) => ({
        Skill1 : column[0],
        Skill2 : column[1]
    }))
    return records;
}*/