import { Component, inject, Input, signal } from '@angular/core';
import { RouterOutlet } from '@angular/router';
import { ServiceCard } from './components/service-card/service-card';
import { ThemeService } from './services/theme.service';

@Component({
  selector: 'app-root',
  imports: [RouterOutlet, ServiceCard],
  templateUrl: './app.html',
})
export class App {
  protected readonly title = signal('microservices-metrics-frontend');
protected themeService = inject(ThemeService);
}
