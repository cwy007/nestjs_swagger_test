import { Body, Controller, Get, Param, Post, Query } from '@nestjs/common';
import { AppService } from './app.service';

@Controller()
export class AppController {
  constructor(private readonly appService: AppService) { }

  @Get()
  getHello(): string {
    return this.appService.getHello();
  }

  @Get('/resources')
  getQuery(@Query('a') a: string, @Query('b') b: string): string {
    console.log(`Received query parameters: a=${a}, b=${b}`);
    return `Query parameters received: a=${a}, b=${b}`;
  }

  @Get('/resources/:id')
  getResource(@Param('id') id: string): string {
    console.log(`Received resource ID: ${id}`);
    return `Resource ID: ${id}`;
  }

  @Post('/resources')
  createResource(@Body('name') name: string): string {
    console.log('Creating a new resource', name);
    return `Resource created with name: ${name}`;
  }
}
