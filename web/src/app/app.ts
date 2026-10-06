import { Component } from "@angular/core";
import { RouterOutlet } from "@angular/router";
import { TranslatePipe } from "@ngx-translate/core";

@Component({
  selector: "app-root",
  imports: [RouterOutlet, TranslatePipe],
  templateUrl: "app.html",
})
export class App {}
