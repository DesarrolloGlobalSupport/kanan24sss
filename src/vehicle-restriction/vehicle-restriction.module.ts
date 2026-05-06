import { Module } from '@nestjs/common';
import { VehicleRestrictionService } from './vehicle-restriction.service';
import { VehicleRestrictionController } from './vehicle-restriction.controller';
import { PeakAndPlateRule } from './domain/peak-and-plate.rule';

@Module({
  controllers: [VehicleRestrictionController],
  providers: [VehicleRestrictionService, PeakAndPlateRule],
})
export class VehicleRestrictionModule { }
