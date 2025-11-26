import { Component } from '@angular/core';
import { FormBuilder, Validators } from '@angular/forms';
import { ApiService } from '../../services/api.service';
import { Router } from '@angular/router';

@Component({
  selector: 'app-login',
  template: `
  <form [formGroup]="form" (ngSubmit)="submit()">
    <input formControlName="email" placeholder="email" />
    <input formControlName="password" type="password" placeholder="senha" />
    <button type="submit">Entrar</button>
  </form>
  <button (click)="register()">Registrar</button>
  `
})
export class LoginComponent {
  form = this.fb.group({
    email: ['', [Validators.required, Validators.email]],
    password: ['', [Validators.required]]
  });

  constructor(private fb: FormBuilder, private api: ApiService, private router: Router) {}

  submit() {
    if (this.form.invalid) return;
    this.api.login(this.form.value).subscribe((res: any) => {
      localStorage.setItem('token', res.accessToken);
      this.router.navigate(['/draw']);
    });
  }

  register() {
    const payload = { email: this.form.value.email, password: this.form.value.password };
    this.api.register(payload).subscribe(() => this.submit());
  }
}