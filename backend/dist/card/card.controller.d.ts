import { CardService } from './card.service';
import { Response } from 'express';
import { AddToStockDto, CreateCardDto, RemoveFromStockDto } from './card.dto';
export declare class CardController {
    private cardService;
    constructor(cardService: CardService);
    getCards(res: Response): Promise<Response<any, Record<string, any>>>;
    addCard(res: Response, createCardDto: CreateCardDto): Promise<Response<any, Record<string, any>>>;
    addToStock(res: Response, addToStockDto: AddToStockDto): Promise<Response<any, Record<string, any>>>;
    removeFromStock(res: Response, removeFromStockDto: RemoveFromStockDto): Promise<Response<any, Record<string, any>>>;
}
