import { Component, Input } from '@angular/core';

@Component({
  selector: 'branch-card',
  imports: [],
  templateUrl: './branch-card.html',
})
export class BranchCard {
  @Input() branchName: string = '';

  timeAgo = '2 hours ago';
  commitMessage = 'fix: resolve authentication token issue on refresh';
  aheadCount = 3;
  behindCount = 12;
}
