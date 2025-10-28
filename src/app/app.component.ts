import { Component, Renderer2, OnInit } from '@angular/core';
import { TranslateService } from '@ngx-translate/core';

@Component({
  selector: 'app-root',
  templateUrl: './app.component.html'
})
export class AppComponent implements OnInit {
  currentLang = 'en';

  constructor(private translate: TranslateService, private renderer: Renderer2) {
    translate.addLangs(['en', 'ar']);
    const savedLang = 'en'
    this.setLanguage(savedLang);
  }

  ngOnInit() {}

  switchLanguage(lang: string) {
    this.setLanguage(lang);
  }

  private setLanguage(lang: string) {
    this.currentLang = lang;
    this.translate.use(lang);

    const dir = lang === 'ar' ? 'rtl' : 'ltr';
    const langAttr = lang === 'ar' ? 'ar' : 'en';

    this.renderer.setAttribute(document.body, 'dir', dir);
    this.renderer.setAttribute(document.documentElement, 'lang', langAttr);
  }
}
