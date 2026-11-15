import { Component, inject } from '@angular/core';
import { CommonModule } from '@angular/common';
import { RouterModule } from '@angular/router';
import { MenuItem } from 'primeng/api';
import { AppMenuitem } from './app.menuitem';
import { RequiresPermission, Roles } from '@/app/core/directives/requires-permission';
import { AuthService } from '@/app/core/services/auth.service';

type MenuItemWithRoles = MenuItem & { roles?: Roles[] };

@Component({
    selector: 'app-menu',
    standalone: true,
    imports: [CommonModule, AppMenuitem, RouterModule],
    template: `<ul class="layout-menu">
        @for (item of model; track item.label) {
            @if (!item.separator) {
                <li app-menuitem [item]="item" [root]="true"></li>
            } @else {
                <li class="menu-separator"></li>
            }
        }
    </ul> `
})
export class AppMenu {
    model: MenuItemWithRoles[] = [];

    ngOnInit() {
        this.model = [
            {
                label: 'Home',
                items: [{ label: 'Dashboard', icon: 'pi pi-fw pi-home', routerLink: ['/'] }]
            },
            {
                label: 'Pages',
                icon: 'pi pi-fw pi-briefcase',
                path: '/pages',
                items: [
                    {
                        label: 'HR',
                        icon: 'pi pi-fw pi-users',
                        routerLink: ['/dashboard/hr'],
                        visible: this.hasRoles(['Admin', 'HR'])
                    },
                    {
                        label: 'Applicants',
                        icon: 'pi pi-fw pi-users',
                        routerLink: ['/dashboard/applicants'],
                        visible: this.hasRoles(['Admin', 'HR'])
                    },
                    {
                        label: 'Applications',
                        icon: 'pi pi-fw pi-briefcase',
                        routerLink: ['/dashboard/applications'],
                        visible: this.hasRoles(['Applicant'])
                    },
                    {
                        label: 'Job Postings',
                        icon: 'pi pi-fw pi-calendar',
                        routerLink: ['/dashboard/job-postings']
                    }
                ]
            }
        ];
    }
    private authService = inject(AuthService);

    private hasRoles(roles: Roles[]) {
        return this.authService.hasRoles(roles);
    }
}
