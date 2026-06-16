import { Card } from './card.model';
import { AddToStockDto, CreateCardDto, RemoveFromStockDto } from './card.dto';
import { SupplierBillingService } from 'src/supplier-billing/supplier-billing.service';
import { ExpensesService } from 'src/expenses/expenses.service';
import { PointBillingService } from 'src/point-billing/point-billing.service';
import { RevenueService } from 'src/revenue/revenue.service';
export declare class CardService {
    private cardModel;
    private supplierBillingService;
    private pointBillingService;
    private revenueService;
    private expensesService;
    constructor(cardModel: typeof Card, supplierBillingService: SupplierBillingService, pointBillingService: PointBillingService, revenueService: RevenueService, expensesService: ExpensesService);
    getCards(): Promise<Card[]>;
    createCard(createCardDto: CreateCardDto): Promise<Card>;
    giveMeCard(cardId: number): Promise<Card | null>;
    returnCard(cardId: number): Promise<Card | null>;
    addToStock(addToStockDto: AddToStockDto): Promise<Card>;
    removeFromStock(removeFromStockDto: RemoveFromStockDto): Promise<Card>;
}
