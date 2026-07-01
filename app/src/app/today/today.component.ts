import { ChangeDetectionStrategy, Component } from '@angular/core';
import { MonthDividerComponent } from './month-divider/month-divider.component';
import { QuickFunctionsComponent } from './quick-functions/quick-functions.component';
import { TabsComponent } from './tabs/tabs.component';
import { SuggestionListComponent } from './suggestion-list/suggestion-list.component';

/**
 * "Today"-Section: Trenner ("Zukünftige Tage anzeigen") und darunter eine Card
 * mit Schnellfunktionen, Tabs und Vorschlags-Chips.
 */
@Component({
  selector: 'app-today',
  imports: [
    MonthDividerComponent,
    QuickFunctionsComponent,
    TabsComponent,
    SuggestionListComponent,
  ],
  templateUrl: './today.component.html',
  styleUrl: './today.component.scss',
  changeDetection: ChangeDetectionStrategy.OnPush,
})
export class TodayComponent {}
