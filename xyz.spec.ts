import{test, expect} from '@playwright/test'

/*test("dynamic table practise", async ({page})=>{

    await page.goto("https://sdetqa.vercel.app/autoplay")
    const title = await page.locator('h3',{hasText:' Dynamic System Processes Table'})
    await expect(title).toBeVisible()

    const rowData = await page.locator("#rows tr ").all()
    const headers = await page.locator("#headers th").allInnerTexts()

    const CPUindex = await headers.findIndex(head => head.trim()==="CPU (%)")
    const networkIndex = await headers.findIndex(head => head.trim()==="Network (Mbps)")

    for(let r of rowData){
        const nameColumn = await r.locator('td').nth(0).innerText()
        if(nameColumn==='Chrome'){
            const tabelCPUload = await r.locator('td').nth(CPUindex).innerText()
            const tableNetworkLoad = await r.locator('td').nth(networkIndex).innerText()
            console.log(tabelCPUload)
            console.log(tableNetworkLoad)

            const pageCPU = await page.locator("strong.chrome-cpu").innerText()
            const pageNetwork = await page.locator("strong.chrome-network").innerText()
            console.log(pageCPU)
            console.log(pageNetwork)

            await expect(tabelCPUload).toBe(pageCPU)
            await expect(tableNetworkLoad).toBe(pageNetwork)

            break

        }

    
    }
})*/


const Page_URL =
  "https://www.amazon.in/?&tag=googhydrabk1-21&ref=pd_sl_5szpgfto9i_e&adgrpid=155259813593&hvpone=&hvptwo=&hvadid=825671333270&hvpos=&hvnetw=g&hvrand=3361902090541440223&hvqmt=e&hvdev=c&hvdvcmdl=&hvlocint=&hvlocphy=1007788&hvtargid=kwd-64107830&hydadcr=14452_2479340&mcid=e9c68a2d0f333bcaacd29ec00843c329&hvocijid=3361902090541440223--&hvexpln=nav&gad_source=1";

test("amazondynamicdropdown", async ({ page }) => {
  await page.goto(Page_URL);

  await expect(page).toHaveURL(/amazon\.in/);

  const homePage = page.locator("#nav-logo a");
  await expect(homePage).toBeVisible();
  await expect(homePage).toBeEnabled();

  const amazonSearch = page.locator("#twotabsearchtextbox");
  await expect(amazonSearch).toBeVisible();

  await amazonSearch.fill("smart");

 
  const options = page.locator(".s-suggestion > span");
  await expect(options.first()).toBeVisible();

  const suggestionTexts = await options.allInnerTexts();

  console.log("Suggestion count:", suggestionTexts.length);
  console.log("All suggestions:", suggestionTexts);

  
  const trimmedArray = suggestionTexts
    .map((item) => item.trim())
    .filter((item) => item.length > 0);

  console.log("Trimmed suggestions:", trimmedArray);


  const uniqueOptions = [...new Set(trimmedArray)];

  console.log("Unique suggestions:", uniqueOptions);


  const targetSuggestion = options.filter({
    hasText: /^watch for man$/,
  });

  if (await targetSuggestion.count() > 0) {
    await targetSuggestion.first().click();
    await expect(page).toHaveURL(/amazon\.in/);
    console.log("Clicked suggestion: watch for man");
  } else {
    console.log('Suggestion "watch for man" was not found.');
  }
});

