import { LoginResponse } from '@/app/core/models/login-response.model';
import { environment } from '@/environments/environment';
import { HttpClient } from '@angular/common/http';
import { computed, effect, inject, Injectable, OnInit, signal } from '@angular/core';
import { Router } from '@angular/router';
import { catchError, map, Observable, tap } from 'rxjs';
import { CreateApplicant } from '@/app/models/applicant.model';
import { User } from '@/app/models/user.model';

@Injectable({ providedIn: 'root' })
export class AuthService implements OnInit {
    private token = signal(localStorage.getItem('token'));
    public id = signal('');
    public fullName = signal('');
    public email = signal('');
    public currentRoles = signal<string[]>([]);
    
    public user = computed(() => (<User>{
        id: this.id(),
        fullName: this.fullName(),
        email: this.email(),
        roles: this.currentRoles()
    }));

    isAuthenticated = computed(() => !!this.token());

    private router = inject(Router);
    private http = inject(HttpClient);

    ngOnInit(): void {

    }
    public init() {
        if (!!this.token()) {
            this.http
                .get<LoginResponse>(`${environment.apiUrl}/auth/me`)
                .pipe(
                    tap((res) => {
                        if (!!res) {
                            this.fullName.set(res.fullName);
                            this.currentRoles.set(res.roles);
                            this.email.set(res.email);
                            this.id.set(res.id)
                        }
                    })
                )
                .subscribe();
        }
    }
    login(email: string, password: string, rememberMe: boolean) {
        return this.http.post<LoginResponse>(`${environment.apiUrl}/auth/login`, { email, password }).pipe(
            tap((response) => {
                rememberMe && localStorage.setItem('token', response.accessToken);

                this.token.set(response.accessToken);
                this.fullName.set(response.fullName);
                this.currentRoles.set(response.roles);
            }),
            catchError((error: any) => {
                this.token.set(null);
                localStorage.clear();
                console.error('Login failed:', error);debugger
                return this.router.navigate(['/auth/login']);
            })
        );
    }

    async logout() {
        localStorage.removeItem('token');
        this.token.set(null);
        await this.router.navigate(['/auth/login']);
    }

    getToken(): string | null {
        return this.token();
    }

    me() {

    }
    hasRoles(roles: string[]): boolean {
        const rs = this.currentRoles();
        console.log(this.currentRoles(), roles)
        const found = roles.some((role) => rs.includes(role));
        return found!;
    }

    register(applicant: CreateApplicant) {
        return this.http.post(`${environment.apiUrl}/auth/register`, applicant);
    }
}
