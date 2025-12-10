import { Component } from '@angular/core';
import { BranchCard } from './components/branch-card/branch-card';

@Component({
  selector: 'service-card',
  imports: [BranchCard],
  templateUrl: './service-card.html', 
})
export class ServiceCard {
  serviceRepo = 'gitlab.com/camalis/camalis-api';
  serviceName = 'API';
}
