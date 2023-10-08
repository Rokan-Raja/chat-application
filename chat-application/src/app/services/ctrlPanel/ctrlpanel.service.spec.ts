import { TestBed } from '@angular/core/testing';

import { CtrlpanelService } from './ctrlpanel.service';

describe('CtrlpanelService', () => {
  let service: CtrlpanelService;

  beforeEach(() => {
    TestBed.configureTestingModule({});
    service = TestBed.inject(CtrlpanelService);
  });

  it('should be created', () => {
    expect(service).toBeTruthy();
  });
});
