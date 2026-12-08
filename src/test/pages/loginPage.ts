import {expect, Locator, Page} from '@playwright/test';
import {BasePage} from "./basePage";

export class LoginPage extends BasePage  {
   
private startButton : Locator;
private headingText : Locator;
private yesRadioOption : Locator;
private noRadioOption: Locator;

    constructor(page: Page) {
        super(page);
        this.startButton = page.getByRole('button', {name: 'Start'});
    // this.headingText = page.getByRole('heading');
        this.headingText = page.locator('.govuk-fieldset__heading.gem-c-radio__heading-text');
        this. yesRadioOption = page.getByRole('radio', {name: 'Yes'});
        this. noRadioOption = page.getByRole('radio', {name: 'No'});

    }

  async clickStart(): Promise<void>{
        await this.startButton.click();
    }

    async verifyHeading(expectedText: string){
       const validatedHeading = await expect(this.headingText).toHaveText(expectedText);
       console.log('Heading text is verified as:', validatedHeading);
    }

    async verifyRadioButtonOption(yesOption: string, noOption: string){
        await this.yesRadioOption.isVisible();
        await this.noRadioOption.isVisible();
    }
}