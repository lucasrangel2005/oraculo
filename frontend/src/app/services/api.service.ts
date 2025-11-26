import { Injectable } from '@angular/core';
import { HttpClient, HttpHeaders } from '@angular/common/http';
import { environment } from '../../environments/environment';

@Injectable({ providedIn: 'root' })
export class ApiService {
  private base = environment.apiBase;

  constructor(private http: HttpClient) {}

  private authHeaders() {
    const token = localStorage.getItem('token');
    return token ? { headers: new HttpHeaders({ Authorization: `Bearer ${token}` }) } : {};
  }

  register(payload: any) { return this.http.post(`${this.base}/api/auth/register`, payload); }
  login(payload: any) { return this.http.post(`${this.base}/api/auth/login`, payload); }
  me() { return this.http.get(`${this.base}/api/auth/me`, this.authHeaders()); }

  getCards(q?: string) {
    const qs = q ? `?q=${encodeURIComponent(q)}` : '';
    return this.http.get(`${this.base}/api/cards${qs}`);
  }

  draw(count = 3) {
    return this.http.post(`${this.base}/api/readings/draw`, { count }, this.authHeaders());
  }

  daily(date?: string) {
    const q = date ? `?date=${date}` : '';
    return this.http.get(`${this.base}/api/readings/daily${q}`);
  }

  history() { return this.http.get(`${this.base}/api/readings/history`, this.authHeaders()); }
}