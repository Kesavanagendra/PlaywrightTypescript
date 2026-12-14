import path from 'path';
import fs from 'fs';
import { TestData } from '../../POM_WithMultipleTestEnvironments/interface/Module1TestDataInterface.ts';

export async function loadTestData() {
 
    const environment = `${process.env.TEST_EXECUTION_ENV}` || 'qa';
    const directoryPath = path.join(__dirname, `../../../test-data/`, environment);

    const jsonData: TestData = {}; // creating jsonData variable with as type of TestData structure
    fs.readdirSync(directoryPath).forEach(file => {
        if (path.extname(file) == '.json') {
            const filepath = path.join(directoryPath, file);
            const fileContent: TestData = JSON.parse(fs.readFileSync(filepath, 'utf-8'));  // we accessing the content from every file.
            Object.assign(jsonData, fileContent);   //Merge the content into a single object
        }
    });
    // console.log("After merge jsonData:", jsonData);
    return jsonData;

}