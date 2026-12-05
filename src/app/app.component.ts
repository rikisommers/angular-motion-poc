import { Component, OnInit, ViewChild, ChangeDetectionStrategy } from '@angular/core';
import { Router, RouterOutlet } from '@angular/router';
import { ThemeService } from './services/theme.service';
import { themes } from './utils/theme';
import { ModalComponent } from "./components/base/modal/modal.component";
import { NavbarComponent } from "./components/navigation/navbar.component";
@Component({
  selector: 'app-root',
  imports: [RouterOutlet, NavbarComponent],
  templateUrl: './app.component.html',
  changeDetection: ChangeDetectionStrategy.Eager,
  styleUrl: './app.component.scss'
})
export class AppComponent implements OnInit {
  @ViewChild(ModalComponent) modalComponent!: ModalComponent;

  constructor(private themeService: ThemeService, private router: Router) {}

  ngOnInit() {
    this.setTheme('light');
  }

  setTheme(themeKey: string) {
    const theme = themes.akc12;
    if (theme) {
      this.themeService.updateTheme(theme.data);
    } else {
      console.error(`Theme not found: ${themeKey}`);
    }
  }

  openModal() {
    this.modalComponent.openModal();
  }

  test(){
    console.log('test');
  }
  onModalStateChange(isOpen: boolean) {
    console.log(`Modal is now ${isOpen ? 'open' : 'closed'}`);
  }
}
