-- Configuração de bonificação por nível
CREATE TABLE IF NOT EXISTS configuracao_bonificacao (
  id SERIAL PRIMARY KEY,
  nivel TEXT NOT NULL CHECK (nivel IN ('META_1', 'META_2', 'META_3', 'SUPER_META')),
  percentual_bonus DECIMAL(5,2) DEFAULT 0,
  valor_fixo DECIMAL(10,2) DEFAULT 0,
  acumulativo BOOLEAN DEFAULT false,
  ativo BOOLEAN DEFAULT true,
  created_at TIMESTAMPTZ DEFAULT NOW(),
  updated_at TIMESTAMPTZ DEFAULT NOW(),
  UNIQUE(nivel)
);

INSERT INTO configuracao_bonificacao (nivel, percentual_bonus, valor_fixo, acumulativo) VALUES
  ('META_1', 2.0, 0, false),
  ('META_2', 3.0, 0, false),
  ('META_3', 4.0, 500, false),
  ('SUPER_META', 5.0, 1000, false)
ON CONFLICT (nivel) DO NOTHING;

-- Medalhas disponíveis
CREATE TABLE IF NOT EXISTS medalhas (
  id TEXT PRIMARY KEY,
  nome TEXT NOT NULL,
  descricao TEXT,
  icone TEXT NOT NULL,
  tipo TEXT NOT NULL,
  criterio JSONB NOT NULL,
  ativo BOOLEAN DEFAULT true,
  created_at TIMESTAMPTZ DEFAULT NOW()
);

INSERT INTO medalhas (id, nome, descricao, icone, tipo, criterio) VALUES
  ('primeira_venda', 'Primeira Venda', 'Realizou sua primeira venda', '🎯', 'especial', '{"tipo": "manual"}'),
  ('meta_1', 'Meta 1', 'Atingiu a Meta 1', '🥉', 'meta_atingida', '{"tipo": "nivel_meta", "nivel": "META_1"}'),
  ('meta_2', 'Meta 2', 'Atingiu a Meta 2', '🥈', 'meta_atingida', '{"tipo": "nivel_meta", "nivel": "META_2"}'),
  ('meta_3', 'Meta 3', 'Atingiu a Meta 3', '🥇', 'meta_atingida', '{"tipo": "nivel_meta", "nivel": "META_3"}'),
  ('super_meta', 'Super Meta', 'Atingiu a Super Meta', '🏆', 'meta_atingida', '{"tipo": "nivel_meta", "nivel": "SUPER_META"}'),
  ('top_1', 'Líder do Mês', 'Foi o líder de vendas do mês', '👑', 'top_ranking', '{"tipo": "ranking", "posicao": 1}'),
  ('top_3', 'Top 3', 'Ficou entre os 3 melhores do mês', '🌟', 'top_ranking', '{"tipo": "ranking", "posicao": 3}'),
  ('streak_5', 'Consistente', '5 dias seguidos com vendas', '🔥', 'consistencia', '{"tipo": "dias_consecutivos", "valor": 5}')
ON CONFLICT (id) DO NOTHING;

-- Medalhas conquistadas por vendedor
CREATE TABLE IF NOT EXISTS medalhas_vendedor (
  id SERIAL PRIMARY KEY,
  vendedor_id INT NOT NULL REFERENCES vendedores(id),
  medalha_id TEXT NOT NULL REFERENCES medalhas(id),
  ano INT NOT NULL,
  mes INT NOT NULL,
  data_conquista TIMESTAMPTZ DEFAULT NOW(),
  UNIQUE(vendedor_id, medalha_id, ano, mes)
);

-- Histórico de bonificação calculada
CREATE TABLE IF NOT EXISTS bonificacao_historico (
  id SERIAL PRIMARY KEY,
  vendedor_id INT NOT NULL REFERENCES vendedores(id),
  ano INT NOT NULL,
  mes INT NOT NULL,
  total_vendas DECIMAL(12,2) NOT NULL,
  nivel_atingido TEXT,
  salario_fixo DECIMAL(10,2) DEFAULT 0,
  bonus_percentual DECIMAL(10,2) DEFAULT 0,
  bonus_valor DECIMAL(10,2) DEFAULT 0,
  bonus_total DECIMAL(10,2) DEFAULT 0,
  total_a_receber DECIMAL(10,2) DEFAULT 0,
  calculado_em TIMESTAMPTZ DEFAULT NOW(),
  UNIQUE(vendedor_id, ano, mes)
);

-- RLS
ALTER TABLE configuracao_bonificacao ENABLE ROW LEVEL SECURITY;
ALTER TABLE medalhas ENABLE ROW LEVEL SECURITY;
ALTER TABLE medalhas_vendedor ENABLE ROW LEVEL SECURITY;
ALTER TABLE bonificacao_historico ENABLE ROW LEVEL SECURITY;

CREATE POLICY "Todos veem configuração" ON configuracao_bonificacao FOR SELECT USING (true);
CREATE POLICY "Gestor gerencia bonificação" ON configuracao_bonificacao FOR ALL USING (
  EXISTS (SELECT 1 FROM vendedores WHERE user_id = auth.uid() AND role IN ('gestor', 'admin'))
);
CREATE POLICY "Todos veem medalhas" ON medalhas FOR SELECT USING (true);
CREATE POLICY "Vendedor vê próprias medalhas" ON medalhas_vendedor FOR SELECT USING (
  vendedor_id IN (SELECT id FROM vendedores WHERE user_id = auth.uid())
  OR EXISTS (SELECT 1 FROM vendedores WHERE user_id = auth.uid() AND role IN ('gestor', 'admin'))
);
