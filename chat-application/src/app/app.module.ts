import { NgModule } from '@angular/core';
import { BrowserModule } from '@angular/platform-browser';
import { AppRoutingModule } from './app-routing.module';
import { AppComponent } from './app.component';
import { LoginModule } from './pages/login/login.module';
import { HomeModule } from './pages/home/home.module';
import { MessageModule } from './pages/message/message.module';
import { HttpClientModule } from '@angular/common/http';
import { DateformatPipe } from './pipes/dateformat/dateformat.pipe';

@NgModule({
  declarations: [
    AppComponent,
    DateformatPipe,
  ],
  imports: [
    BrowserModule,
    AppRoutingModule,
    LoginModule,
    HomeModule,
    MessageModule,
    HttpClientModule
  ],
  providers: [],
  bootstrap: [AppComponent]
})
export class AppModule { }
