import { Component, input } from "@angular/core";

@Component({
    selector: 'app-entity-field',
    standalone: true,
    template:`<div class="flex flex-col gap-2">
        <span class="font-semibold text-xl">{{name()}}</span>
        <span class="font-light">{{value()}}</span>
    </div>`
})
export class EntityField {
    name = input.required()
    value = input<unknown>();
}
