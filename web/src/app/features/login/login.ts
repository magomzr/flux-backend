import { Component, inject, signal } from "@angular/core";
import { FormBuilder, ReactiveFormsModule, Validators } from "@angular/forms";
import { Router } from "@angular/router";
import { AuthService } from "../../core/auth/auth.service";
import { TranslatePipe } from "@ngx-translate/core";

@Component({
  selector: "app-login",
  imports: [ReactiveFormsModule, TranslatePipe],
  templateUrl: "login.html",
})
export class Login {
  private readonly auth = inject(AuthService);
  private readonly router = inject(Router);
  private readonly fb = inject(FormBuilder);

  readonly loading = signal(false);
  readonly error = signal<string | null>(null);

  readonly form = this.fb.nonNullable.group({
    email: ["", [Validators.required, Validators.email]],
    password: ["", [Validators.required, Validators.minLength(6)]],
  });

  submit(): void {
    if (this.form.invalid || this.loading()) return;

    this.loading.set(true);
    this.error.set(null);

    this.auth.login(this.form.getRawValue()).subscribe({
      next: () => {
        this.auth.isInternal() ? this.router.navigate(["/tenants"]) : this.router.navigate(["/"]);
      },
      error: (err) => {
        this.error.set(err.status === 401 ? "login.wrongEmailOrPassword" : "login.generalError");
        this.loading.set(false);
      },
    });
  }
}
