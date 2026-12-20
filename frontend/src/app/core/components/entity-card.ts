import { Component, input } from '@angular/core';

@Component({
    selector: 'app-entity-card',
    standalone: true,
    template: `<div class="card entity-card">
        <ng-content select="[header]"></ng-content>
        <div class="mt-4">
            <ng-content />
        </div>
    </div> `
})
export class EntityCard {}
