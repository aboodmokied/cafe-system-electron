import { ValidationOptions, ValidatorConstraintInterface, ValidationArguments } from 'class-validator';
import { Sequelize } from 'sequelize-typescript';
export declare class ExistsInDbConstraint implements ValidatorConstraintInterface {
    private readonly sequelize;
    constructor(sequelize: Sequelize);
    validate(value: any, args: ValidationArguments): Promise<boolean>;
    defaultMessage(args: ValidationArguments): string;
}
export declare function ExistsInDb(modelClass: any, column?: string, validationOptions?: ValidationOptions): (object: Object, propertyName: string) => void;
