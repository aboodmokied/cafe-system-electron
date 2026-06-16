import { CardImport } from './card-import.model';
import { CreateCardImportDto } from './card-import.dto';
export declare class CardImportService {
    private cardImportModel;
    constructor(cardImportModel: typeof CardImport);
    addImport(createCardImportDto: CreateCardImportDto): Promise<CardImport>;
}
