-- ============================================
-- CACHE DE VENDAS (sync da API Fone Ninja)
-- ============================================

-- Tabela principal de vendas
CREATE TABLE IF NOT EXISTS vendas_cache (
  id BIGINT PRIMARY KEY,
  data_venda TIMESTAMPTZ NOT NULL,
  vendedor_id INT NOT NULL,
  vendedor_nome TEXT NOT NULL,
  cliente_nome TEXT,
  valor_total DECIMAL(12,2) NOT NULL,
  valor_desconto DECIMAL(12,2) DEFAULT 0,
  valor_liquido DECIMAL(12,2) NOT NULL,
  valor_produtos DECIMAL(12,2) DEFAULT 0,
  valor_acessorios DECIMAL(12,2) DEFAULT 0,
  qtd_itens INT DEFAULT 0,
  forma_pagamento TEXT,
  parcelas INT DEFAULT 1,
  status TEXT DEFAULT 'concluida',
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW()
);

-- Índices para consultas frequentes
CREATE INDEX IF NOT EXISTS idx_vendas_cache_data
  ON vendas_cache(data_venda DESC);
CREATE INDEX IF NOT EXISTS idx_vendas_cache_vendedor
  ON vendas_cache(vendedor_id);
CREATE INDEX IF NOT EXISTS idx_vendas_cache_mes
  ON vendas_cache(DATE_TRUNC('month', data_venda));

-- Tabela de vendedores (cadastro local)
CREATE TABLE IF NOT EXISTS vendedores (
  id SERIAL PRIMARY KEY,
  api_id INT UNIQUE,
  nome TEXT NOT NULL,
  email TEXT UNIQUE,
  user_id UUID REFERENCES auth.users(id),
  role TEXT DEFAULT 'vendedor' CHECK (role IN ('vendedor', 'gestor', 'admin')),
  ativo BOOLEAN DEFAULT true,
  salario_fixo DECIMAL(10,2) DEFAULT 0,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

-- Tabela de metas mensais
CREATE TABLE IF NOT EXISTS metas_mensais (
  id SERIAL PRIMARY KEY,
  ano INT NOT NULL,
  mes INT NOT NULL CHECK (mes BETWEEN 1 AND 12),
  nivel TEXT NOT NULL,
  valor DECIMAL(12,2) NOT NULL,
  tipo TEXT DEFAULT 'produtos' CHECK (tipo IN ('produtos', 'acessorios', 'geral')),
  ativo BOOLEAN DEFAULT true,
  UNIQUE(ano, mes, nivel, tipo)
);

-- Inserir metas padrão
INSERT INTO metas_mensais (ano, mes, nivel, valor, tipo) VALUES
  (2026, 2, 'META 1', 570000, 'geral'),
  (2026, 2, 'META 2', 630000, 'geral'),
  (2026, 2, 'META 3', 720000, 'geral'),
  (2026, 2, 'SUPER META', 780000, 'geral')
ON CONFLICT DO NOTHING;

-- View agregada por vendedor/mês
CREATE OR REPLACE VIEW vendas_por_vendedor_mes AS
SELECT
  vendedor_id,
  vendedor_nome,
  DATE_TRUNC('month', data_venda) AS mes,
  COUNT(*) AS qtd_vendas,
  SUM(valor_liquido) AS total_vendas,
  SUM(valor_produtos) AS total_produtos,
  SUM(valor_acessorios) AS total_acessorios,
  AVG(valor_liquido) AS ticket_medio,
  CASE WHEN SUM(valor_produtos) > 0
    THEN (SUM(valor_acessorios) / SUM(valor_produtos)) * 100
    ELSE 0
  END AS taxa_acessorios
FROM vendas_cache
WHERE status = 'concluida'
GROUP BY vendedor_id, vendedor_nome, DATE_TRUNC('month', data_venda);

-- RLS (Row Level Security)
ALTER TABLE vendas_cache ENABLE ROW LEVEL SECURITY;
ALTER TABLE vendedores ENABLE ROW LEVEL SECURITY;
ALTER TABLE metas_mensais ENABLE ROW LEVEL SECURITY;

-- Políticas: vendedor vê apenas suas vendas, gestor vê tudo
CREATE POLICY "Vendedor vê próprias vendas" ON vendas_cache
  FOR SELECT USING (
    vendedor_id IN (
      SELECT api_id FROM vendedores WHERE user_id = auth.uid()
    )
    OR
    EXISTS (
      SELECT 1 FROM vendedores
      WHERE user_id = auth.uid() AND role IN ('gestor', 'admin')
    )
  );

CREATE POLICY "Gestor gerencia vendedores" ON vendedores
  FOR ALL USING (
    user_id = auth.uid()
    OR
    EXISTS (
      SELECT 1 FROM vendedores
      WHERE user_id = auth.uid() AND role IN ('gestor', 'admin')
    )
  );

CREATE POLICY "Todos veem metas" ON metas_mensais
  FOR SELECT USING (true);

CREATE POLICY "Gestor gerencia metas" ON metas_mensais
  FOR ALL USING (
    EXISTS (
      SELECT 1 FROM vendedores
      WHERE user_id = auth.uid() AND role IN ('gestor', 'admin')
    )
  );
