import { BadRequestException, Injectable, PipeTransform } from '@nestjs/common';

@Injectable()
export class CustomParseIntPipe implements PipeTransform<string, number> {
  private readonly message: string;

  constructor(message = 'id 必须是有效的数字') {
    this.message = message;
  }

  transform(value: string): number {
    const num = Number(value);
    if (isNaN(num) || !Number.isInteger(num)) {
      throw new BadRequestException(this.message);
    }
    return num;
  }
}
