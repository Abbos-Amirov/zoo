import { Injectable } from '@nestjs/common';

@Injectable()
export class CatService {
    public getHello(): string{
        return 'MYAUV'
    }

    public introducte(): string{
        return "My name is Tom"
    }
}
