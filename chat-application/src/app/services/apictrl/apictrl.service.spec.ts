import { TestBed } from '@angular/core/testing';

import { ApictrlService } from './apictrl.service';

describe('ApictrlService', () => {
  let service: ApictrlService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(ApictrlService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
