import { CallHandler, Injectable, NestInterceptor } from '@nestjs/common';
import { map, Observable } from 'rxjs';

import { CODE } from '@/common/code';
import { Response } from '@/common/interfaces/response.interface';

@Injectable()
export class SuccessResponseInterceptor implements NestInterceptor {
  intercept(_context: unknown, next: CallHandler): Observable<Response> {
    return next.handle().pipe(
      map((data: unknown) => ({
        code: CODE.SUCCESS,
        data,
        msg: 'success',
        success: true,
      })),
    );
  }
}
