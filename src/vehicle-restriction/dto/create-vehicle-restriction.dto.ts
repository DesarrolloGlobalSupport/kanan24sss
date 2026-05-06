import { IsDate, IsDateString, IsString, Length, Matches, Max, Min } from "class-validator";

export class CreateVehicleRestrictionDto {


    @IsString()
    @Matches(/^[A-Z]{3}-?\d{4}$/, {
        message: `El numero de placa es incorrecto, deberia verse asi Ejm: ABC-1269`
    })
    licensePlate: string;

    @IsDateString({}, {
        message: `La fecha ingresada es incorrecta, deberia estar en este formato: "2026-10-02"`
    })
    date: string;

    @IsString()
    @Matches(/^([01]\d|2[0-3]):([0-5]\d)$/, {
        message: `La hora no tiene el formato incorrecto, deberia verse asi Ejm: 08:10`
    })
    time: string;
}
