import { Module } from '@nestjs/common';
import { ServeStaticModule } from '@nestjs/serve-static';
import { join } from 'path';
import { VehicleRestrictionModule } from './vehicle-restriction/vehicle-restriction.module';

@Module({
  imports: [
    VehicleRestrictionModule,
    ServeStaticModule.forRoot({
      rootPath: join(__dirname, '..', 'public'), // dist/public ← correcto con tu nest-cli
    }),
  ],
})
export class AppModule {}