import { Injectable } from '@angular/core';

@Injectable({
  providedIn: 'root'
})
export class DataHolderService {

  endpoints = {
    "login": 'auth/login',
    "user": 'api/user',
    "register": 'api/user',
    "filterUser": 'api/user/filter',
  }

}
