import { Model } from "sequelize-typescript";
export declare class CustomModel extends Model {
    static findWithPagination(page: number, limit: number, otherOptions?: any): Promise<{
        data: CustomModel[];
        pagination: {
            page: number;
            limit: number;
            totalPages: number;
        };
    }>;
    static findWithPaginationAndSearch(page: number, limit: number, otherOptions: any | undefined, q: string, whiteList: string[]): Promise<{
        data: CustomModel[];
        pagination: {
            page: number;
            limit: number;
            totalPages: number;
        };
    }>;
}
