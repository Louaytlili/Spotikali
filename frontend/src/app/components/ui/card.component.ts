import { Component, Input } from '@angular/core';

@Component({
  selector: 'app-card',
  standalone: true,
  template: `
  <div class="card">
    <div class="cover-wrap">
      <img [src]="data?.image || 'https://picsum.photos/200'" alt="cover">
      <button class="play-overlay" aria-label="play">
        ▶
      </button>
    </div>
    <div class="info">
      <h4>{{ data?.title }}</h4>
      <p>{{ data?.subtitle }}</p>
    </div>
  </div>
  `,
  styles: [
  `.card{background:#181818;border-radius:8px;padding:16px;transition:background .3s transform .18s, box-shadow .18s;box-shadow:0 2px 6px rgba(0,0,0,0.5);}`,
  `.card img{width:100%;border-radius:8px;margin-bottom:12px;display:block;object-fit:cover;height:180px}`,
  `.cover-wrap{position:relative;overflow:hidden;border-radius:8px}`,
  `.play-overlay{position:absolute;right:8px;bottom:8px;background:linear-gradient(90deg,rgba(107,92,255,0.9),rgba(0,212,255,0.85));border:none;color:#fff;padding:8px;border-radius:999px;opacity:0;transform:translateY(6px);transition:all .18s}`,
  `.card:hover .play-overlay{opacity:1;transform:translateY(0);box-shadow:0 6px 18px rgba(107,92,255,0.18)}`,
  `.card:hover{background:#282828;cursor:pointer;transform:scale(1.03);box-shadow:0 8px 24px rgba(107,92,255,0.12),0 2px 10px rgba(0,0,0,0.6)}`,
  `.card h4{margin:0;font-size:15px;color:#fff;font-weight:600}`,
  `.card p{font-size:12px;color:#b3b3b3;margin:6px 0 0}`
  ]
})
export class CardComponent { @Input() data:any }
