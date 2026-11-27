import { Injectable } from '@nestjs/common';

@Injectable()
export class AppService {
  getHealth() {
    return {
      status: 'ok',
      service: '마이링크 (MyLink)',
      version: '1.0.0',
      timestamp: new Date().toISOString(),
    };
  }
}
