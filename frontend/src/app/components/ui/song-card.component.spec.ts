import { ComponentFixture, TestBed } from '@angular/core/testing';
import { SongCardComponent } from './song-card.component';
import { By } from '@angular/platform-browser';

describe('SongCardComponent', () => {
  let fixture: ComponentFixture<SongCardComponent>;
  let component: SongCardComponent;

  beforeEach(async () => {
    // Provide a minimal NgZone stub so tests don't fail with NG0908 if Zone.js
    // hasn't been initialized in the runtime. This is a safe test shim for
    // simple isolated component tests.
    const ngZoneStub: Partial<any> = {
      run: (fn: any) => fn(),
      runGuarded: (fn: any) => fn(),
      runOutsideAngular: (fn: any) => fn(),
      onUnstable: { subscribe: () => ({ unsubscribe() {} }) } as any,
      onMicrotaskEmpty: { subscribe: () => ({ unsubscribe() {} }) } as any,
      onStable: { subscribe: () => ({ unsubscribe() {} }) } as any,
      onError: { subscribe: () => ({ unsubscribe() {} }) } as any,
    };

    await TestBed.configureTestingModule({
      imports: [SongCardComponent],
      providers: [
        { provide: (await import('@angular/core')).NgZone, useValue: ngZoneStub }
      ]
    }).compileComponents();

    fixture = TestBed.createComponent(SongCardComponent);
    component = fixture.componentInstance;
    component.title = 'Test Title';
    component.sub = 'Artist · 3:12';
  component.art = '/assets/library.png';
    fixture.detectChanges();
  });

  it('should create', () => {
    expect(component).toBeTruthy();
  });

  it('emits activate on click', () => {
    spyOn(component.activate, 'emit');
    const el = fixture.debugElement.query(By.css('.song-card'));
    el.triggerEventHandler('click', null);
    expect(component.activate.emit).toHaveBeenCalled();
  });

  it('emits activate on Enter keydown', () => {
    spyOn(component.activate, 'emit');
    const el = fixture.debugElement.query(By.css('.song-card'));
    const event = new KeyboardEvent('keydown', { key: 'Enter' });
    el.nativeElement.dispatchEvent(event);
    fixture.detectChanges();
    expect(component.activate.emit).toHaveBeenCalled();
  });
});
