import { Component, OnInit } from '@angular/core';
import { FormGroup, FormBuilder, Validators } from '@angular/forms';
import { StorageService } from '../../core/services/storage.service';
import { ApiService } from '../../core/services/api.service';
import { OpenAiService } from '../../core/services/openai.service';
import { NzModalService } from 'ng-zorro-antd/modal';
import { take } from 'rxjs/operators';

@Component({
  selector: 'app-wizard',
  templateUrl: './wizard.component.html',
  styleUrls: ['./wizard.component.scss']
})
export class WizardComponent implements OnInit {
  stepIndex = 0;
  steps = ['STEPS.PERSONAL', 'STEPS.FAMILY_FINANCIAL', 'STEPS.SITUATIONS'];
  countries = [
  { code: 'US', name: 'United States' },
  { code: 'AE', name: 'United Arab Emirates' },
  { code: 'SA', name: 'Saudi Arabia' },
  { code: 'EG', name: 'Egypt' },
  { code: 'GB', name: 'United Kingdom' },
  { code: 'FR', name: 'France' },
  { code: 'DE', name: 'Germany' },
  { code: 'AF', name: 'Afghanistan' },
  { code: 'AL', name: 'Albania' },
  { code: 'DZ', name: 'Algeria' },
  { code: 'AS', name: 'American Samoa' },
  { code: 'AD', name: 'Andorra' },
  { code: 'AO', name: 'Angola' },
  { code: 'AI', name: 'Anguilla' },
  { code: 'AG', name: 'Antigua and Barbuda' },
  { code: 'AR', name: 'Argentina' },
  { code: 'AM', name: 'Armenia' },
  { code: 'AW', name: 'Aruba' },
  { code: 'AU', name: 'Australia' },
  { code: 'AT', name: 'Austria' },
  { code: 'AZ', name: 'Azerbaijan' },
  { code: 'BS', name: 'Bahamas' },
  { code: 'BH', name: 'Bahrain' },
  { code: 'BD', name: 'Bangladesh' },
  { code: 'BB', name: 'Barbados' },
  { code: 'BY', name: 'Belarus' },
  { code: 'BE', name: 'Belgium' },
  { code: 'BZ', name: 'Belize' },
  { code: 'BJ', name: 'Benin' },
  { code: 'BM', name: 'Bermuda' },
  { code: 'BT', name: 'Bhutan' },
  { code: 'BO', name: 'Bolivia' },
  { code: 'BA', name: 'Bosnia and Herzegovina' },
  { code: 'BW', name: 'Botswana' },
  { code: 'BV', name: 'Bouvet Island' },
  { code: 'BR', name: 'Brazil' },
  { code: 'IO', name: 'British Indian Ocean Territory' },
  { code: 'BN', name: 'Brunei Darussalam' },
  { code: 'BG', name: 'Bulgaria' },
  { code: 'BF', name: 'Burkina Faso' },
  { code: 'BI', name: 'Burundi' },
  { code: 'KH', name: 'Cambodia' },
  { code: 'CM', name: 'Cameroon' },
  { code: 'CA', name: 'Canada' },
  { code: 'CV', name: 'Cape Verde' },
  { code: 'KY', name: 'Cayman Islands' },
  { code: 'CF', name: 'Central African Republic' },
  { code: 'TD', name: 'Chad' },
  { code: 'CL', name: 'Chile' },
  { code: 'CN', name: 'China' },
  { code: 'CX', name: 'Christmas Island' },
  { code: 'CC', name: 'Cocos (Keeling) Islands' },
  { code: 'CO', name: 'Colombia' },
  { code: 'KM', name: 'Comoros' },
  { code: 'CG', name: 'Congo' },
  { code: 'CD', name: 'Congo (Democratic Republic of the)' },
  { code: 'CK', name: 'Cook Islands' },
  { code: 'CR', name: 'Costa Rica' },
  { code: 'HR', name: 'Croatia' },
  { code: 'CU', name: 'Cuba' },
  { code: 'CW', name: 'Curaçao' },
  { code: 'CY', name: 'Cyprus' },
  { code: 'CZ', name: 'Czechia' },
  { code: 'DK', name: 'Denmark' },
  { code: 'DJ', name: 'Djibouti' },
  { code: 'DM', name: 'Dominica' },
  { code: 'DO', name: 'Dominican Republic' },
  { code: 'EC', name: 'Ecuador' },
  { code: 'EG', name: 'Egypt' },
  { code: 'SV', name: 'El Salvador' },
  { code: 'GQ', name: 'Equatorial Guinea' },
  { code: 'ER', name: 'Eritrea' },
  { code: 'EE', name: 'Estonia' },
  { code: 'SZ', name: 'Eswatini' },
  { code: 'ET', name: 'Ethiopia' },
  { code: 'FK', name: 'Falkland Islands (Malvinas)' },
  { code: 'FO', name: 'Faroe Islands' },
  { code: 'FJ', name: 'Fiji' },
  { code: 'FI', name: 'Finland' },
  { code: 'FR', name: 'France' },
  { code: 'GF', name: 'French Guiana' },
  { code: 'PF', name: 'French Polynesia' },
  { code: 'TF', name: 'French Southern Territories' },
  { code: 'GA', name: 'Gabon' },
  { code: 'GM', name: 'Gambia' },
  { code: 'GE', name: 'Georgia' },
  { code: 'DE', name: 'Germany' },
  { code: 'GH', name: 'Ghana' },
  { code: 'GI', name: 'Gibraltar' },
  { code: 'GR', name: 'Greece' },
  { code: 'GL', name: 'Greenland' },
  { code: 'GD', name: 'Grenada' },
  { code: 'GU', name: 'Guam' },
  { code: 'GT', name: 'Guatemala' },
  { code: 'GG', name: 'Guernsey' },
  { code: 'GN', name: 'Guinea' },
  { code: 'GW', name: 'Guinea-Bissau' },
  { code: 'GY', name: 'Guyana' },
  { code: 'HT', name: 'Haiti' },
  { code: 'HM', name: 'Heard Island and McDonald Islands' },
  { code: 'HN', name: 'Honduras' },
  { code: 'HK', name: 'Hong Kong' },
  { code: 'HU', name: 'Hungary' },
  { code: 'IS', name: 'Iceland' },
  { code: 'IN', name: 'India' },
  { code: 'ID', name: 'Indonesia' },
  { code: 'IR', name: 'Iran' },
  { code: 'IQ', name: 'Iraq' },
  { code: 'IE', name: 'Ireland' },
  { code: 'IL', name: 'Israel' },
  { code: 'IT', name: 'Italy' },
  { code: 'JM', name: 'Jamaica' },
  { code: 'JP', name: 'Japan' },
  { code: 'JE', name: 'Jersey' },
  { code: 'JO', name: 'Jordan' },
  { code: 'KZ', name: 'Kazakhstan' },
  { code: 'KE', name: 'Kenya' },
  { code: 'KI', name: 'Kiribati' },
  { code: 'KR', name: 'Korea (Republic of)' },
  { code: 'KW', name: 'Kuwait' },
  { code: 'KG', name: 'Kyrgyzstan' },
  { code: 'LV', name: 'Latvia' },
  { code: 'LB', name: 'Lebanon' },
  { code: 'LS', name: 'Lesotho' },
  { code: 'LR', name: 'Liberia' },
  { code: 'LY', name: 'Libya' },
  { code: 'LI', name: 'Liechtenstein' },
  { code: 'LT', name: 'Lithuania' },
  { code: 'LU', name: 'Luxembourg' },
  { code: 'MO', name: 'Macao' },
  { code: 'MK', name: 'North Macedonia' },
  { code: 'MG', name: 'Madagascar' },
  { code: 'MW', name: 'Malawi' },
  { code: 'MY', name: 'Malaysia' },
  { code: 'MV', name: 'Maldives' },
  { code: 'ML', name: 'Mali' },
  { code: 'MT', name: 'Malta' },
  { code: 'MH', name: 'Marshall Islands' },
  { code: 'MQ', name: 'Martinique' },
  { code: 'MR', name: 'Mauritania' },
  { code: 'MU', name: 'Mauritius' },
  { code: 'YT', name: 'Mayotte' },
  { code: 'MX', name: 'Mexico' },
  { code: 'FM', name: 'Micronesia (Federated States of)' },
  { code: 'MD', name: 'Moldova' },
  { code: 'MC', name: 'Monaco' },
  { code: 'MN', name: 'Mongolia' },
  { code: 'ME', name: 'Montenegro' },
  { code: 'MS', name: 'Montserrat' },
  { code: 'MA', name: 'Morocco' },
  { code: 'MZ', name: 'Mozambique' },
  { code: 'MM', name: 'Myanmar' },
  { code: 'NA', name: 'Namibia' },
  { code: 'NR', name: 'Nauru' },
  { code: 'NP', name: 'Nepal' },
  { code: 'NL', name: 'Netherlands' },
  { code: 'NC', name: 'New Caledonia' },
  { code: 'NZ', name: 'New Zealand' },
  { code: 'NI', name: 'Nicaragua' },
  { code: 'NE', name: 'Niger' },
  { code: 'NG', name: 'Nigeria' },
  { code: 'NU', name: 'Niue' },
  { code: 'NF', name: 'Norfolk Island' },
  { code: 'MP', name: 'Northern Mariana Islands' },
  { code: 'NO', name: 'Norway' },
  { code: 'OM', name: 'Oman' },
  { code: 'PK', name: 'Pakistan' },
  { code: 'PW', name: 'Palau' },
  { code: 'PS', name: 'Palestine, State of' },
  { code: 'PA', name: 'Panama' },
  { code: 'PG', name: 'Papua New Guinea' },
  { code: 'PY', name: 'Paraguay' },
  { code: 'PE', name: 'Peru' },
  { code: 'PH', name: 'Philippines' },
  { code: 'PN', name: 'Pitcairn' },
  { code: 'PL', name: 'Poland' },
  { code: 'PT', name: 'Portugal' },
  { code: 'PR', name: 'Puerto Rico' },
  { code: 'QA', name: 'Qatar' },
  { code: 'RE', name: 'Réunion' },
  { code: 'RO', name: 'Romania' },
  { code: 'RU', name: 'Russian Federation' },
  { code: 'RW', name: 'Rwanda' },
  { code: 'BL', name: 'Saint Barthélemy' },
  { code: 'SH', name: 'Saint Helena'  }
  ] 
  personalForm!: FormGroup;
  familyForm!: FormGroup;
  situationForm!: FormGroup;
  loading = false;
 date = null;
  constructor(
    private fb: FormBuilder,
    private storage: StorageService,
    private api: ApiService,
    private openAi: OpenAiService,
    private modal: NzModalService
  ) {}

  ngOnInit() {
    this.initForms();
    this.loadSaved();
  }

  initForms() {
    this.personalForm = this.fb.group({
      name: ['', [Validators.required]],
      phone: ['', Validators.required],
      email: ['', [Validators.required, Validators.email]],
      nationalId: ['', [Validators.required]],
      dob: ['', [Validators.required]],
      gender: ['', Validators.required],
      address: ['', Validators.required],
      city: ['', Validators.required],
      state: ['', Validators.required],
      country: ['', Validators.required],
    });

    this.familyForm = this.fb.group({
      maritalStatus: ['', Validators.required],
      dependents: [0, [Validators.min(0)]],
      employmentStatus: ['', Validators.required],
      monthlyIncome: [0, Validators.required],
      housingStatus: ['', Validators.required]
    });

    this.situationForm = this.fb.group({
      financialSituation: ['', Validators.required],
      employmentCircumstances: ['', Validators.required],
      reasonForApplying: ['', Validators.required]
    });
  }

  next() {
    if (this.currentFormInvalid()) {
      this.currentForm().markAllAsTouched();
      return;
    }
    if (this.stepIndex < this.steps.length - 1) {
      this.stepIndex++;
    }
    this.saveProgress();
  }

  prev() {
    if (this.stepIndex > 0) this.stepIndex--;
  }

  currentFormInvalid() {
    const form = this.currentForm();
    return form.invalid;
  }
  currentForm(): FormGroup {
    return [this.personalForm, this.familyForm, this.situationForm][this.stepIndex];
  }

  saveProgress() {
    const payload = {
      personal: this.personalForm.value,
      family: this.familyForm.value,
      situation: this.situationForm.value
    };
    this.storage.save(payload);
  }

  loadSaved() {
    const data = this.storage.load();
    if (data) {
      this.personalForm.patchValue(data.personal || {});
      this.familyForm.patchValue(data.family || {});
      this.situationForm.patchValue(data.situation || {});
    }
  }

  clearProgress() {
    this.storage.clear();
    this.initForms();
  }

  submit() {
    if (this.personalForm.invalid || this.familyForm.invalid || this.situationForm.invalid) {
      this.personalForm.markAllAsTouched();
      this.familyForm.markAllAsTouched();
      this.situationForm.markAllAsTouched();
      return;
    }
    const payload = {
      personal: this.personalForm.value,
      family: this.familyForm.value,
      situation: this.situationForm.value
    };
    this.loading = true;
    this.api.submitApplication(payload).pipe(take(1)).subscribe({
      next: res => {
        this.loading = false;
        this.storage.clear();
        this.modal.success({
          nzTitle: 'Submitted',
          nzContent: `Your application is submitted (id: ${res.id}).`
        });
      },
      error: err => {
        this.loading = false;
        this.modal.error({
          nzTitle: 'Submission Failed',
          nzContent: 'Please try again later.'
        });
      }
    });
  }

  // AI helper
  helpMeWrite(fieldKey: 'financialSituation' | 'employmentCircumstances' | 'reasonForApplying') {
    const promptMap: any = {
      financialSituation: 'I am unemployed with no income. Help me describe my financial hardship in civil, concise language.',
      employmentCircumstances: 'Describe the following employment situation: I lost my job due to company closure and have been searching for 6 months.',
      reasonForApplying: 'Give a compassionate explanation of why I need financial support for rent and utilities due to unexpected medical bills.'
    };
    const prompt = promptMap[fieldKey];

    const fetchModal = this.modal.info({
      nzTitle: 'Generating suggestion...',
      nzContent: 'Please wait — generating from AI',
      nzOkLoading: false,
      nzClosable: false,
      nzMaskClosable: false,
      nzFooter: null
    });

    this.openAi.generateSuggestion(prompt, 10000).pipe(take(1)).subscribe({
      next: suggestion => {
        fetchModal.destroy();
        this.showSuggestionModal(fieldKey, suggestion);
      },
      error: err => {
        fetchModal.destroy();
        this.modal.error({
          nzTitle: 'AI Suggestion Failed',
          nzContent: err.message || 'Failed to get AI suggestion. Please try again later.'
        });
      }
    });
  }

  private showSuggestionModal(fieldKey: any, suggestion: string) {
    const modal = this.modal.create({
      nzTitle: 'AI suggestion',
      nzContent: 'Suggestion modal',
      nzFooter: null
    });
    // simplified: in this package, modal content is basic text
    modal.afterOpen.subscribe(() => {});
  }

  filterCountry = (input: string, option: any) =>
  option.nzLabel.toLowerCase().includes(input.toLowerCase());
}
