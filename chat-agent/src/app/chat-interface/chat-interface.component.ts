import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

export interface Message {
    id: string;
    sender: 'user' | 'ai';
    text: string;
    timestamp: Date;
}

export interface Session {
    id: string;
    title: string;
    lastMessage: string;
    timestamp: Date;
    messages: Message[];
}

import { AuthService } from '../auth/auth.service';

@Component({
    selector: 'app-chat-interface',
    standalone: true,
    imports: [CommonModule, FormsModule],
    templateUrl: './chat-interface.component.html',
    styleUrls: ['./chat-interface.component.css']
})
export class ChatInterfaceComponent {
    sessions: Session[] = [];
    selectedSession: Session | null = null;
    newMessageText: string = '';
    isTyping: boolean = false;
    currentUser;

    constructor(public authService: AuthService) {
        this.currentUser = this.authService.currentUser;
        this.generateMockData();
    }

    generateMockData() {
        // Generate some mock sessions
        this.sessions = [
            {
                id: '1',
                title: 'Angular Architecture Discussion',
                lastMessage: 'That sounds like a solid plan for the modules.',
                timestamp: new Date(Date.now() - 1000 * 60 * 60 * 2), // 2 hours ago
                messages: [
                    { id: 'm1', sender: 'user', text: 'How should I structure my Angular app?', timestamp: new Date(Date.now() - 1000 * 60 * 60 * 2.5) },
                    { id: 'm2', sender: 'ai', text: 'For scalable applications, I recommend a feature-based structure. Group your components, services, and models by feature rather than by type.', timestamp: new Date(Date.now() - 1000 * 60 * 60 * 2.4) },
                    { id: 'm3', sender: 'user', text: 'What about shared components?', timestamp: new Date(Date.now() - 1000 * 60 * 60 * 2.3) },
                    { id: 'm4', sender: 'ai', text: 'Create a SharedModule or a shared directory (if using standalone) for reusable UI components, pipes, and directives.', timestamp: new Date(Date.now() - 1000 * 60 * 60 * 2.2) },
                ]
            },
            {
                id: '2',
                title: 'Debug Login Issue',
                lastMessage: 'Let me check the auth token format.',
                timestamp: new Date(Date.now() - 1000 * 60 * 60 * 24), // 1 day ago
                messages: [
                    { id: 'm5', sender: 'user', text: 'I am getting a 401 error on login.', timestamp: new Date(Date.now() - 1000 * 60 * 60 * 24.5) },
                    { id: 'm6', sender: 'ai', text: 'Have you checked if the JWT token is being attached to the headers correctly?', timestamp: new Date(Date.now() - 1000 * 60 * 60 * 24.4) },
                ]
            },
            {
                id: '3',
                title: 'Recipe Ideas',
                lastMessage: 'Pasta carbonara is a great choice.',
                timestamp: new Date(Date.now() - 1000 * 60 * 60 * 48), // 2 days ago
                messages: [
                    { id: 'm7', sender: 'user', text: 'Give me some dinner ideas for tonight.', timestamp: new Date(Date.now() - 1000 * 60 * 60 * 48.5) },
                    { id: 'm8', sender: 'ai', text: 'How about a classic Pasta Carbonara? It is quick and delicious.', timestamp: new Date(Date.now() - 1000 * 60 * 60 * 48.4) },
                ]
            }
        ];

        // Select the first session by default
        if (this.sessions.length > 0) {
            this.selectedSession = this.sessions[0];
        }
    }

    selectSession(session: Session) {
        this.selectedSession = session;
    }

    startNewSession() {
        const newSession: Session = {
            id: Date.now().toString(),
            title: 'New Chat',
            lastMessage: '',
            timestamp: new Date(),
            messages: []
        };
        this.sessions.unshift(newSession);
        this.selectedSession = newSession;
    }

    sendMessage() {
        if (!this.newMessageText.trim() || !this.selectedSession) return;

        const newMessage: Message = {
            id: Date.now().toString(),
            sender: 'user',
            text: this.newMessageText,
            timestamp: new Date()
        };

        this.selectedSession.messages.push(newMessage);
        this.selectedSession.lastMessage = this.newMessageText;
        this.selectedSession.timestamp = new Date();

        this.isTyping = true;
        this.newMessageText = '';

        // Simulate AI response (placeholder for SSE)
        setTimeout(() => {
            this.isTyping = false;
            if (this.selectedSession) {
                const aiResponse: Message = {
                    id: (Date.now() + 1).toString(),
                    sender: 'ai',
                    text: 'This is a mock response. In the future, this will be streamed via SSE.',
                    timestamp: new Date()
                };
                this.selectedSession.messages.push(aiResponse);
                this.selectedSession.lastMessage = aiResponse.text;
            }
        }, 2000);
    }
}
