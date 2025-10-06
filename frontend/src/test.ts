// Test setup for Karma/Jasmine with Zone.js
// Load base Zone.js first to ensure runtime zones are present before the testing
// helpers are registered. This avoids runtime NG0908 when tests execute.
// Use the explicit distribution entry to ensure the base Zone is loaded
// before Angular's testing helpers are registered.
import 'zone.js/dist/zone';
import 'zone.js/dist/zone-testing';
import { getTestBed } from '@angular/core/testing';
import { BrowserDynamicTestingModule, platformBrowserDynamicTesting } from '@angular/platform-browser-dynamic/testing';

getTestBed().initTestEnvironment(BrowserDynamicTestingModule, platformBrowserDynamicTesting());
