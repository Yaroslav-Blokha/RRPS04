CREATE TABLE IF NOT EXISTS receipts (
    id UUID PRIMARY KEY DEFAULT gen_random_uuid(),
    order_id VARCHAR(100) NOT NULL,
    amount DECIMAL(10, 2) NOT NULL,
    items JSONB NOT NULL,
    timestamp TIMESTAMPTZ DEFAULT NOW(),
    status VARCHAR(20) NOT NULL DEFAULT 'pending',
    error_message TEXT,
    processed_at TIMESTAMPTZ,
    created_at TIMESTAMPTZ DEFAULT NOW(),
    updated_at TIMESTAMPTZ DEFAULT NOW()
);

CREATE INDEX IF NOT EXISTS idx_receipts_order_id ON receipts(order_id);
CREATE INDEX IF NOT EXISTS idx_receipts_status ON receipts(status);
CREATE INDEX IF NOT EXISTS idx_receipts_timestamp ON receipts(timestamp);

CREATE OR REPLACE FUNCTION update_updated_at_column()
RETURNS TRIGGER AS $$
BEGIN
    NEW.updated_at = NOW();
    RETURN NEW;
END;
$$ language 'plpgsql';

CREATE TRIGGER update_receipts_updated_at
    BEFORE UPDATE ON receipts
    FOR EACH ROW
    EXECUTE FUNCTION update_updated_at_column();

COMMENT ON TABLE receipts IS 'Таблиця для зберігання чеків замовлень';
COMMENT ON COLUMN receipts.id IS 'Унікальний ідентифікатор чека';
COMMENT ON COLUMN receipts.order_id IS 'ID замовлення';
COMMENT ON COLUMN receipts.amount IS 'Загальна сума замовлення';
COMMENT ON COLUMN receipts.items IS 'JSON масив товарів';
COMMENT ON COLUMN receipts.status IS 'Статус: pending, processing, completed, failed';
COMMENT ON COLUMN receipts.error_message IS 'Повідомлення про помилку (якщо є)';
COMMENT ON COLUMN receipts.processed_at IS 'Час обробки чека';

INSERT INTO receipts (order_id, amount, items, status) VALUES
(
    'ORDER-001',
    1299.99,
    '[
        {"name": "Ноутбук", "price": 999.99, "quantity": 1},
        {"name": "Миша", "price": 150.00, "quantity": 2}
    ]'::jsonb,
    'pending'
);

SELECT * FROM receipts;
