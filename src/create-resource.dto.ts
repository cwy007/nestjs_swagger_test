import { ApiProperty, ApiPropertyOptional } from "@nestjs/swagger";

export class CreateResourceDto {
  @ApiProperty({ name: 'name', enum: ['Resource A', 'Resource B', 'Resource C'] })
  name: string;

  @ApiPropertyOptional({ name: 'description', example: 'This is a sample resource description.' })
  description: string;

  @ApiProperty({ name: 'tags', type: [String], example: ['tag1', 'tag2', 'tag3'] })
  tags: string[];
}
