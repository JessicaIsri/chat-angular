import { Injectable, signal } from '@angular/core';
import { Router } from '@angular/router';

@Injectable({
    providedIn: 'root'
})
export class AuthService {
    currentUser = signal<{ email: string; name: string } | null>(null);

    constructor(private router: Router) { }

    login(email: string, password: string): boolean {
        if (email === 'teste@teste' && password === '123') {
            this.currentUser.set({ email, name: 'Jessica Dias' });
            this.router.navigate(['/chat']);
            return true;
        }
        return false;
    }

    logout() {
        this.currentUser.set(null);
        this.router.navigate(['/login']);
    }

    isLoggedIn(): boolean {
        return this.currentUser() !== null;
    }
}
