import { Injectable } from '@nestjs/common';

@Injectable()
export class AppService {
  getHello(): string {
    return 'Salom World!';
  }

  public getDetail(): string{
    return "Here are Zoo details!";
  }
}
