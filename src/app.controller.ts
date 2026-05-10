import { Body, Controller, Get, HttpStatus, Param, Post, Query, UnauthorizedException } from '@nestjs/common';
import { AppService } from './app.service';
import { ApiOperation, ApiParam, ApiQuery, ApiResponse } from '@nestjs/swagger';

@Controller()
export class AppController {
  constructor(private readonly appService: AppService) { }

  @Get()
  getHello(): string {
    return this.appService.getHello();
  }

  @ApiOperation({
    summary: 'Get query parameters a and b',
    description:
      'This endpoint accepts query parameters a and b and returns them in the response.',
  })
  @ApiResponse({
    status: HttpStatus.OK,
    description: 'Query parameters received successfully.',
    type: String,
  })
  @ApiQuery({
    name: 'a',
    required: false,
    description: 'The first query parameter',
    type: String,
    example: 'exampleValueA',
  })
  @ApiQuery({
    name: 'b',
    required: true,
    description: 'The second query parameter',
    type: String,
    example: 'exampleValueB',
  })
  @Get('/resources')
  getQuery(@Query('a') a: string, @Query('b') b: string): string {
    console.log(`Received query parameters: a=${a}, b=${b}`);
    return `Query parameters received: a=${a}, b=${b}`;
  }

  @ApiOperation({
    summary: 'Get a resource by ID',
    description:
      'This endpoint accepts a resource ID as a path parameter and returns the corresponding resource.',
  })
  @ApiResponse({
    status: HttpStatus.OK,
    description: 'Resource retrieved successfully.',
    type: String,
  })
  @ApiResponse({
    status: HttpStatus.UNAUTHORIZED,
    description: 'Unauthorized access to the resource.',
  })
  @ApiParam({
    name: 'id',
    description: 'The ID of the resource to retrieve',
    example: 12345,
    required: true,
    type: Number,
  })
  @Get('/resources/:id')
  getResource(@Param('id') id: number): string {
    console.log(`Received resource ID: ${id}`);
    if (id !== 12345) {
      throw new UnauthorizedException('You are not authorized to access this resource.');
    }
    return `Resource ID: ${id}`;
  }

  @ApiOperation({
    summary: 'Create a new resource',
    description:
      'This endpoint accepts a name in the request body and creates a new resource with that name.',
  })
  @ApiResponse({
    status: 201,
    description: 'Resource created successfully.',
    type: String,
  })
  @Post('/resources')
  createResource(@Body('name') name: string): string {
    console.log('Creating a new resource', name);
    return `Resource created with name: ${name}`;
  }
}
