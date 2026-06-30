import { ChangeDetectionStrategy, Component, signal } from '@angular/core';
import { AppWrapperComponent } from './wrappers/app-wrapper/app-wrapper.component';
import { ToolbarComponent } from './wrappers/toolbar/toolbar.component';
import { FabComponent } from './wrappers/fab/fab.component';
import { DiagramComponent } from './diagram/diagram.component';

@Component({
  selector: 'app-root',
  imports: [AppWrapperComponent, ToolbarComponent, FabComponent, DiagramComponent],
  templateUrl: './app.html',
  styleUrl: './app.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class App {
  /**
   * Scroll-Schwelle (px), ab der die Toolbar in die kompakte Variante wechselt.
   * Platzhalterwert – wird festgelegt, sobald die erste echte Inhaltsseite steht.
   */
  protected readonly compactThreshold = 32;

  /** Ob die Toolbar aktuell kompakt dargestellt wird. */
  protected readonly compact = signal(false);

  protected onScroll(event: Event): void {
    const top = (event.target as HTMLElement).scrollTop;
    this.compact.set(top > this.compactThreshold);
  }
}
