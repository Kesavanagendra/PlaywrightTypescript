import { test } from "../../src/POM_WithMultipleTestEnvironments/fixture/Testfixture_Module1json";

test('Page object model', async ({ page, homeobj, resultobj, playobj, testDataobj}) => {

    await page.setViewportSize({width:1920 , height:1080});  // to maximize the browser
 
    await homeobj.baseurl();
    await homeobj.navigateTo(String(testDataobj.Module1TestData?.Skill1)); 

    await resultobj.clickOnPlayListLink(String(testDataobj.Module1TestData?.Skill1));

    // await playobj.expectedTitile(`${process.env.SEARCH_KEYWORDs}`+' ✅ - YouTube'); // Enable this to work for POMtest1 and sample_POMtest1.spec.ts files

    await playobj.expectedTitile(String(testDataobj.Module1TestData?.Skill1)+' ✅ - YouTube'); // Enable this to work for Module1Jsontest.spec.ts files



    console.log(`Skill : ${String(testDataobj.Module1TestData?.Skill1)}`);
    console.log(`Skill : ${String(testDataobj.Module1TestData?.Skill2)}`);
    console.log(`Skill : ${String(testDataobj.Module1TestData?.Skill3)}`);
});