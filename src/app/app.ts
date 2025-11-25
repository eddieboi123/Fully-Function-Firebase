import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { IncidentReport } from './components/incident-report/incident-report';
import { ReliefDistribution} from './components/relief-distribution/relief-distribution';
import { EvacuationCenter } from './components/evacuation-center/evacuation-center';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [
    CommonModule,
    IncidentReport,
    ReliefDistribution,
    EvacuationCenter
  ],
  templateUrl: './app.html',
  styleUrl: './app.css'
})
export class App {
  activeTab = 'incidents';

  setActiveTab(tab: string) {
    this.activeTab = tab;
  }
}

export default App;