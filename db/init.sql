-- ノートテーブルの作成
CREATE TABLE IF NOT EXISTS notes (
    id INT AUTO_INCREMENT PRIMARY KEY,
    title VARCHAR(100) NOT NULL,
    content TEXT NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP,
    updated_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP ON UPDATE CURRENT_TIMESTAMP
);

-- テストデータの登録
INSERT INTO notes (title, content) VALUES
('Docker Compose Notes', 'Docker Compose manages multiple containers. Define services in compose.yaml.'),
('Shopping List', 'Milk, Eggs, Bread, Coffee Beans'),
('Meeting Notes', 'Next meeting is on Monday. Need to prepare documents.');