import { Injectable } from '@nestjs/common';

@Injectable()
export class AppService {
  getHello(): string {
    return 'Hello World!';
  }

  public getDetail(  ) {
    const matn = "Here are Zoo details"
    return matn
  }
}
