import { Global, Module } from '@nestjs/common';
import { HttpModule } from '@nestjs/axios';
import { ZohoAuthService } from './zoho-auth.service';

@Global()
@Module({
  imports: [HttpModule],
  providers: [ZohoAuthService],
  exports: [ZohoAuthService],
})
export class ZohoAuthModule {}
