import { NgIf } from '@angular/common';
import { Directive, inject, input, TemplateRef, ViewContainerRef, OnInit, computed, effect } from '@angular/core';
import { AuthService } from '../services/auth.service';

export type Roles = 'Admin' | 'HR' | 'Applicant' | string;
let t = 0;
@Directive({
    selector: '[requires]',
    standalone: true
})
export class RequiresPermission implements OnInit {
    templateRef = inject(TemplateRef);
    viewContainerRef = inject(ViewContainerRef);
    authService = inject(AuthService);

    requires = input.required<Roles[]|undefined>();

    private hasView = false;

    ngOnInit() {
        console.log("requires", this.requires())
        const showView = this.authService.hasRoles(this.requires() || [])
        if (showView) {
            this.viewContainerRef.createEmbeddedView(this.templateRef);
        } else {
            this.viewContainerRef.clear();
        }
    }
}
