import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { LoginModule } from './pages/login/login.module';
import { HomeModule } from './pages/home/home.module';
import { MessageModule } from './pages/message/message.module';
import { HttpClientModule } from '@angular/common/http';
import { DateformatPipe } from './pipes/dateformat/dateformat.pipe';
import { SocketIoModule, SocketIoConfig } from 'ngx-socket-io';
import { AppHeaderComponent } from './components/app-header/app-header.component';
import { ProfileModule } from './pages/profile/profile.module';
import { RegisterModule } from './pages/register/register.module';
import { ReactiveFormsModule } from '@angular/forms';
import { Select2Module } from 'ng-select2-component';
const config: SocketIoConfig = { url: 'http://192.168.1.6:3001', options: {} };

@NgModule({
  declarations: [
    AppComponent,
    DateformatPipe,
    AppHeaderComponent,
  ],
  imports: [
    BrowserModule,
    AppRoutingModule,
    LoginModule,
    HomeModule,
    MessageModule,
    HttpClientModule,
    ProfileModule,
    RegisterModule,
    Select2Module,
    ReactiveFormsModule,
    SocketIoModule.forRoot(config)
  ],
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule { }
