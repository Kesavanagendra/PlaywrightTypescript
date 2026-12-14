import { test } from '../../src/POM_FrameworkWithFixtures/fixtures/Testfixture_POMtest1.ts';


test('Page object model', async ({ page, homeobj1, resultobj1, playobj1 }) => {

    await page.setViewportSize({ width: 1920, height: 1080 });  // to maximize the browser

    await homeobj1.baseurl();
    await homeobj1.navigateTo('Playwright by Testers Talk');

    await resultobj1.clickOnPlayListLink(`${process.env.POMtest1_SEARCH_KEYWORDS}`);

    await playobj1.expectedTitile('Playwright by Testers Talk ✅ - YouTube');
});