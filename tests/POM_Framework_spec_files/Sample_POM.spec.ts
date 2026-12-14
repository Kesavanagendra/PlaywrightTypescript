import {test , expect} from '@playwright/test';
import { Homepage } from '../../src/Sample_POM_Framework/pages/Homepage';
import { Resultspage } from '../../src/Sample_POM_Framework/pages/Resultspage';
import { Playlistpage } from '../../src/Sample_POM_Framework/pages/Playlistpage';

test('Page object model', async({page}) =>{

    await page.setViewportSize({width:1920 , height:1080});  // to maximize the browser

    const homeobj = new Homepage(page);
    await homeobj.baseurl();
    await homeobj.navigateTo('Playwright by Testers Talk');


    const resultobj = new Resultspage(page);
    await resultobj.clickOnPlayListLink();

    const playobj = new Playlistpage(page);
    await playobj.expectedTitile('Playwright by Testers Talk ✅ - YouTube');
})





// Using Global Hooks and fixtures for Above code
/*import {test} from '../../src/Sample_POM_Framework/fixture/Testfixture_Sample.ts';      // hew is the change will importing test from fixtures
import { Homepage } from '../../src/Sample_POM_Framework/pages/Homepage';
import { Resultspage } from '../../src/Sample_POM_Framework/pages/Resultspage';
import { Playlistpage } from '../../src/Sample_POM_Framework/pages/Playlistpage';

test('Page object model', async({page}) =>{

    await page.setViewportSize({width:1920 , height:1080});  // to maximize the browser

    const homeobj = new Homepage(page);
    await homeobj.baseurl();
    await homeobj.navigateTo('Playwright by Testers Talk');


    const resultobj = new Resultspage(page);
   await resultobj.clickOnPlayListLink();

    const playobj = new Playlistpage(page);
    await playobj.expectedTitile('Playwright by Testers Talk ✅ - YouTube');
})*/