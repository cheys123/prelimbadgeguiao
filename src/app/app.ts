import { Component } from '@angular/core';
import { CommonModule } from '@angular/common';
import { FormsModule } from '@angular/forms';

@Component({
  selector: 'app-root',
  standalone: true,
  imports: [CommonModule, FormsModule],
  template: `
    <nav class="navbar navbar-expand-lg navbar-light bg-white sticky-top shadow-sm">
      <div class="container">
        <div class="navbar-nav d-flex flex-row">
          <a class="nav-link px-3" (click)="setPage('main')" [class.active]="currentPage === 'main'">Home</a>
          <a class="nav-link px-3" (click)="setPage('partners')" [class.active]="currentPage === 'partners'">Our Partners</a>
          <a class="nav-link px-3" (click)="setPage('about')" [class.active]="currentPage === 'about'">About the Organization</a>
          <a class="nav-link px-3" (click)="setPage('join')" [class.active]="currentPage === 'join'">Join Us!</a>
        </div>
      </div>
    </nav>

    <main>
      <div *ngIf="currentPage === 'main'" class="fade-in">
        <div class="hero-section main-hero">
          <div class="hero-glass-box text-center text-white">
            <h1 class="display-4 fw-bold">Research Conferences</h1>
            <p class="lead fs-2">Join our online events this 2021!</p>
            <button class="btn btn-outline-light px-4 py-2 mt-3 rounded-0">Early Bird Registration</button>
          </div>
        </div>

        <div class="container mt-5">
          <h1 class="text-center mb-5 fw-bold section-title">Join our Research Conferences around the Globe!</h1>
          <div class="row g-4 mb-5">
            <div class="col-md-3 col-sm-6" *ngFor="let loc of locations">
              <div class="card h-100 location-card border-0">
                <div class="card-img-wrapper">
                  <img [src]="loc.img" class="card-img-top rounded-0" [alt]="loc.name">
                </div>
                <div class="card-body px-0">
                  <h5 class="card-title fw-bold">{{ loc.name }}</h5>
                  <p class="card-text text-muted small lh-base">{{ loc.desc }}</p>
                </div>
                <ul class="list-group list-group-flush border-0">
                  <li class="list-group-item border-top-0 border-bottom py-2 px-0 small">{{ loc.tag1 }}</li>
                  <li class="list-group-item border-top-0 border-bottom py-2 px-0 small">Cultural Events</li>
                  <li class="list-group-item border-top-0 border-bottom py-2 px-0 small">Safety and Security</li>
                </ul>
                <div class="card-footer bg-white border-0 px-0 py-3">
                  <a href="javascript:void(0)" class="text-primary text-decoration-none fw-bold small">Learn more</a>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div *ngIf="currentPage === 'partners'" class="fade-in">
        <div class="banner-section partners-banner">
          <div class="container text-center text-white">
            <div class="hero-glass-box mx-auto" style="max-width: 800px;">
              <h1 class="display-5 fw-bold mb-3">Our Partners</h1>
              <p class="lead">You can achieve a very impressive effect by using our animated navbar, which is transparent on start, and change the color after the scroll.</p>
              <button class="btn btn-outline-light px-4 rounded-0">Become a Sponsor</button>
            </div>
          </div>
        </div>
        <div class="container mt-5">
          <h3 class="text-center mb-4 fw-bold">Below are our Corporate Partners</h3>
          <div class="table-responsive">
            <table class="table table-bordered align-middle">
              <thead>
                <tr>
                  <th>Company</th>
                  <th>Trademark</th>
                  <th>Sponsorship</th>
                  <th>Go to Website</th>
                </tr>
              </thead>
              <tbody>
                <tr *ngFor="let p of partners">
                  <td class="fw-bold">{{ p.name }}</td>
                  <td class="text-center"><img [src]="p.logo" style="height: 45px;"></td>
                  <td>{{ p.tier }}</td>
                  <td><a href="#" class="text-primary text-decoration-none">View website</a></td>
                </tr>
              </tbody>
            </table>
          </div>
        </div>
      </div>

      <div *ngIf="currentPage === 'about'" class="fade-in">
        <div class="banner-section about-banner">
          <div class="container text-center text-white">
            <div class="hero-glass-box mx-auto" style="max-width: 850px;">
              <h1 class="display-5 fw-bold mb-3">About the Organization</h1>
              <p class="lead">Learn how the team and committee leadership are shaping the world of conferences, get the latest conference news and updates on our blog, and contact us for guidance.</p>
              <button class="btn btn-outline-light px-4 rounded-0">Learn More</button>
            </div>
          </div>
        </div>
        <div class="container mt-5 pb-5">
          <div class="col-lg-10">
            <h2 class="fw-bold mb-4 display-6">About</h2>
            <p class="text-secondary fs-5 lh-lg">
              We believe in transparency, cooperation globally, and the free exchange of talent and ideas. A forum for the sharing of these technical and humanitarian discussions is given for meetings, conferences and other events. We are rincommitted to creating a secure, constructive and supportive atmosphere for all participants in conferences, activities and meetings who participate in these discussions with us.
            </p>
            
            <div class="mt-4">
              <button class="btn btn-light border shadow-sm px-3 py-1" (click)="registerClick()">
                Click here to get a FREE Gift!
              </button>
            </div>

            <div *ngIf="clickMessage" class="mt-3 fade-in alert alert-info d-inline-block">
              {{ clickMessage }}
            </div>

            <p class="text-secondary fs-5 lh-lg mt-4">
              Conferences are a part of the legacy of this organization and continue today to be a catalyst for creativity. We are committed to developing strategies that support and expand the conference activities throughout the world.
            </p>
          </div>
        </div>
      </div>

      <div *ngIf="currentPage === 'join'" class="fade-in">
        <div class="banner-section join-banner">
          <div class="container text-center text-white">
            <div class="hero-glass-box mx-auto" style="max-width: 800px;">
              <h1 class="display-5 fw-bold mb-3">Join Our Mailing List!</h1>
              <p class="lead">Join and meet thousands of academicians around the globe and stay updated!</p>
              <button class="btn btn-outline-light px-4 rounded-0">Click here to JOIN!</button>
            </div>
          </div>
        </div>
        <div class="container mt-5 mb-5">
          <h2 class="fw-bold mb-4">Fill the form below:</h2>
          <hr>
          <div class="row g-3">
            <div class="col-md-5">
              <div class="mb-3 d-flex align-items-center">
                <label class="me-3" style="min-width: 80px;">Firstname:</label>
                <input type="text" [(ngModel)]="firstname" class="form-control rounded-0">
              </div>
            </div>
            <div class="col-md-5">
              <div class="mb-3 d-flex align-items-center">
                <label class="me-3" style="min-width: 80px;">Lastname:</label>
                <input type="text" [(ngModel)]="lastname" class="form-control rounded-0">
              </div>
            </div>
            <div class="col-12"><p>Fullname: {{ firstname }} {{ lastname }}</p></div>
            
            <div class="col-md-10">
              <div class="mb-3 d-flex align-items-center">
                <label class="me-3" style="min-width: 160px;">Enter Email Address:</label>
                <input type="email" [(ngModel)]="email" class="form-control rounded-0">
              </div>
              <p>Email: {{ email }}</p>
            </div>

            <div class="col-md-10">
              <div class="mb-3 d-flex align-items-center">
                <label class="me-3" style="min-width: 160px;">Enter Institution/Affiliation:</label>
                <input type="text" [(ngModel)]="inst" class="form-control rounded-0">
              </div>
              <p>Academic Institution: {{ inst }}</p>
            </div>
          </div>
        </div>
      </div>
    </main>
  `,
  styles: [`
    .nav-link { color: #555 !important; margin-right: 1rem; cursor: pointer; transition: 0.3s; }
    .nav-link:hover, .nav-link.active { color: #000 !important; font-weight: bold; }
    
    .hero-section { height: 450px; display: flex; align-items: center; justify-content: center; background-size: cover; background-position: center; }
    .main-hero { background-image: linear-gradient(rgba(0,0,0,0.2), rgba(0,0,0,0.2)), url('https://images.unsplash.com/photo-1449824913935-59a10b8d2000?w=1200'); }
    
    .banner-section { height: 380px; display: flex; align-items: center; background-size: cover; background-position: center; }
    .partners-banner { background-image: linear-gradient(rgba(0,0,0,0.4), rgba(0,0,0,0.4)), url('https://images.unsplash.com/photo-1464822759023-fed622ff2c3b?w=1200'); }
    .about-banner, .join-banner { background-image: linear-gradient(rgba(0,0,0,0.4), rgba(0,0,0,0.4)), url('https://images.unsplash.com/photo-1441974231531-c6227db76b6e?w=1200'); }

    .hero-glass-box { background: rgba(255, 255, 255, 0.15); backdrop-filter: blur(8px); padding: 3rem; border: 1px solid rgba(255,255,255,0.2); width: 90%; }
    
    .location-card { border-radius: 0; }
    .card-img-top { height: 200px; object-fit: cover; border-radius: 0; }
    .list-group-item { color: #444; border-color: #eee !important; }
    
    .section-title { font-size: 2.8rem; letter-spacing: -1px; }
    .fade-in { animation: fadeIn 0.5s ease-in; }
    @keyframes fadeIn { from { opacity: 0; } to { opacity: 1; } }
  `]
})
export class App {
  currentPage = 'main';
  firstname = ''; lastname = ''; email = ''; inst = '';
  clickMessage = '';

  locations = [
    { name: 'France', tag1: 'Architecture and Fine Arts', desc: 'The largest country in Western Europe, has long been a gateway between the continent\'s northern and southern regions.', img: 'https://images.unsplash.com/photo-1502602898657-3e91760cbb34?w=400' },
    { name: 'Seoul', tag1: 'Humanities and Arts', desc: 'Korean Sŏul, formally Sŏul-t\'ukpyŏlsi ("Special City of Seoul"), city and capital of South Korea (the Republic of Korea).', img: 'https://images.unsplash.com/photo-1538481199705-c710c4e965fc?w=400' },
    { name: 'San Francisco', tag1: 'Science and Techology', desc: 'It is a cultural and financial centre of the western United States and one of the country\'s most cosmopolitan cities.', img: 'https://images.unsplash.com/photo-1501594907352-04cda38ebc29?w=400' },
    { name: 'Boston', tag1: 'Engineering and Tech', desc: 'Best known for its famous baked beans, Fenway Park, The Boston Marathon, and of course for the bar from Cheers.', img: 'https://media.istockphoto.com/id/1407903532/photo/boston-massachusetts.jpg?s=612x612&w=0&k=20&c=r7w6y8E4NDznDkF4dfVtN6oLwccD7GDcy71RDOfsv-A=' }
  ];

  partners = [
    { name: 'Microsoft', logo: 'https://upload.wikimedia.org/wikipedia/commons/4/44/Microsoft_logo.svg', tier: 'Platinum' },
    { name: 'Apple, Inc.', logo: 'https://upload.wikimedia.org/wikipedia/commons/f/fa/Apple_logo_black.svg', tier: 'Gold' },
    { name: 'Amazon', logo: 'https://upload.wikimedia.org/wikipedia/commons/a/a9/Amazon_logo.svg', tier: 'Silver' },
    { name: 'Google, Inc.', logo: 'https://upload.wikimedia.org/wikipedia/commons/2/2f/Google_2015_logo.svg', tier: 'Bronze' }
  ];

  setPage(page: string) { this.currentPage = page; }
  registerClick() { this.clickMessage = 'Thank you for your interest! We have sent a gift to your email.'; }
}