import { Body, Controller, Get, Param, Post, Query  } from '@nestjs/common';
import { DogService } from './dog.service';
import type {Request}  from 'express'


@Controller('dog')
export class DogController {

    constructor(private readonly dogService: DogService) {}
    @Get() public getHello(): string {
    return this.dogService.getHello()
    }

    @Get ('greet/:id') 
    public introducte(@Param() params:any, @Query() query: any): string{
        console.log('params:',params)
        console.log('query:',query)
        return this.dogService.introducte();
    }

    @Post ('edit') 
    public modifyDetail(@Body() body: any): string{
        console.log('params:',body)
    
        return this.dogService.modifyDetail();
    }
}
